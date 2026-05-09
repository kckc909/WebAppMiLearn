import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { course_enrollments, Prisma } from '@prisma/client';

import { PrismaService } from '../../../prisma.service.js';

import {

  CreateEnrollmentDto,

  QueryEnrollmentDto,

  UpdateEnrollmentDto,

} from './enrollments.dto.js';



@Injectable()

export class EnrollmentsService {

  constructor(private readonly prisma: PrismaService) { }



  async findAll(query: QueryEnrollmentDto) {

    const page = query.page ?? 1;

    const limit = query.limit ?? 10;

    const skip = (page - 1) * limit;



    const where: Prisma.course_enrollmentsScalarWhereInput = {};



    if (query.course_id !== undefined) {

      where.course_id = query.course_id;

    }



    if (query.student_id !== undefined) {

      where.student_id = query.student_id;

    }



    if (query.status !== undefined) {

      where.status = query.status;

    }



    const [items, total] = await this.prisma.$transaction([

      this.prisma.course_enrollments.findMany({

        where,

        include: {

          courses: {

            select: { 
              id: true, 
              title: true, 
              slug: true, 
              status: true,
              thumbnail_url: true,
              users_courses_instructor_idTousers: {
                select: {
                  full_name: true,
                }
              },
              course_categories: {
                select: {
                  name: true,
                }
              }
            },

          },

          users: {

            select: { id: true, full_name: true, email: true, avatar_url: true },

          },

          lesson_progress: {
            select: {
              lesson_id: true,
              is_completed: true,
            }
          }

        },

        orderBy: { enrolled_at: 'desc' },

        skip,

        take: limit,

      }),

      this.prisma.course_enrollments.count({ where }),

    ]);

    
    // Enrich items with next_lesson_id, completed status, and certificates
    const enrichedItems = await Promise.all(items.map(async (item) => {
      // Get all lessons for this course
      const allLessons = await this.prisma.lessons.findMany({
        where: {
          sections: {
            course_id: item.course_id,
          }
        },
        select: {
          id: true,
          order_index: true,
          sections: {
            select: {
              order_index: true,
            }
          }
        },
        orderBy: [
          { sections: { order_index: 'asc' } },
          { order_index: 'asc' }
        ]
      });

      // Find first incomplete lesson
      const completedLessonIds = item.lesson_progress
        .filter(lp => lp.is_completed)
        .map(lp => lp.lesson_id);
      
      const nextLesson = allLessons.find(lesson => !completedLessonIds.includes(lesson.id));
      
      // Check if completed
      const completed = item.progress >= 100 || (allLessons.length > 0 && completedLessonIds.length >= allLessons.length);

      // Get certificates for this enrollment
      const certificates = await this.prisma.certificates.findMany({
        where: {
          student_id: item.student_id,
          course_id: item.course_id,
        },
        select: {
          id: true,
          certificate_code: true,
          certificate_url: true,
          issued_at: true,
          users: {
            select: {
              full_name: true,
            }
          }
        }
      });

      return {
        ...item,
        courses: {
          ...item.courses,
          certificates,
        },
        next_lesson_id: nextLesson?.id || allLessons[0]?.id || null,
        completed,
      };
    }));


    return {

      data: enrichedItems,

      pagination: {

        page,

        limit,

        total,

        total_pages: Math.ceil(total / limit),

      },

    };

  }



  async findById(id: number): Promise<course_enrollments> {

    const enrollment = await this.prisma.course_enrollments.findUnique({

      where: { id },

      include: {

        courses: true,

        users: { select: { id: true, full_name: true, email: true } },

        lesson_progress: true,

      },

    });



    if (!enrollment) {

      throw new NotFoundException(`Không tìm thấy đăng ký với ID ${id}`);

    }



    return enrollment;

  }



  async create(payload: CreateEnrollmentDto): Promise<course_enrollments> {

    const [course, student, existing] = await Promise.all([

      this.prisma.courses.findUnique({ where: { id: payload.course_id } }),

      this.prisma.users.findUnique({ where: { id: payload.student_id } }),

      this.prisma.course_enrollments.findFirst({

        where: {

          course_id: payload.course_id,

          student_id: payload.student_id,

        },

      }),

    ]);



    if (!course) {

      throw new NotFoundException('Không tìm thấy khóa học');

    }



    if (!student) {

      throw new NotFoundException('Không tìm thấy học viên');

    }



    if (existing) {

      throw new BadRequestException('Học viên đã đăng ký khóa học này');

    }



    // Create enrollment and invoice in a transaction

    const result = await this.prisma.$transaction(async (tx) => {

      // Create enrollment

      const enrollment = await tx.course_enrollments.create({

        data: payload,

        include: {

          courses: { select: { id: true, title: true, slug: true } },

          users: { select: { id: true, full_name: true, email: true } },

        },

      });



      // Calculate price (use discount_price if available, otherwise use price)

      const finalPrice = course.discount_price ?? course.price;

      const subtotal = finalPrice;

      const discount = course.discount_price ? Number(course.price) - Number(course.discount_price) : 0;

      const tax = 0; // No tax for now

      const totalAmount = finalPrice;



      // Generate invoice number

      const invoiceNumber = `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;



      // Create invoice

      const invoice = await tx.invoices.create({

        data: {

          invoice_number: invoiceNumber,

          user_id: payload.student_id,

          total_amount: totalAmount,

          subtotal: subtotal,

          discount: discount,

          tax: tax,

          payment_method: 'free', // Default to free, can be updated later

          status: Number(finalPrice) === 0 ? 'PAID' : 'PENDING',

          issued_at: new Date(),

          paid_at: Number(finalPrice) === 0 ? new Date() : null,

        },

      });



      // Create invoice detail

      await tx.invoice_details.create({

        data: {

          invoice_id: invoice.id,

          item_type: 'COURSE',

          item_id: course.id,

          amount: finalPrice,

          status: 'ACTIVE',

        },

      });



      return enrollment;

    });



    return result;

  }



  async update(id: number, payload: UpdateEnrollmentDto): Promise<course_enrollments> {

    await this.findById(id);



    const data: Prisma.course_enrollmentsUpdateInput = {

      progress: payload.progress,

      status: payload.status,

    };



    if (payload.status === 'COMPLETED') {

      data.completed_at = new Date();

      data.progress = 100;

    }



    if (payload.status === 'ACTIVE') {

      data.completed_at = null;

    }



    return this.prisma.course_enrollments.update({

      where: { id },

      data,

      include: {

        courses: { select: { id: true, title: true, slug: true } },

        users: { select: { id: true, full_name: true, email: true } },

      },

    });

  }



  async complete(id: number): Promise<course_enrollments> {

    await this.findById(id);

    return this.prisma.course_enrollments.update({

      where: { id },

      data: {

        progress: 100,

        status: 'COMPLETED',

        completed_at: new Date(),

      },

    });

  }



  async delete(id: number): Promise<{ message: string }> {

    await this.findById(id);

    await this.prisma.course_enrollments.delete({ where: { id } });

    return { message: 'Hủy đăng ký khóa học thành công' };

  }



  async checkEnrollment(courseId: number, userId: number) {

    const enrollment = await this.prisma.course_enrollments.findFirst({

      where: {

        course_id: courseId,

        student_id: userId,

      },

      include: {

        lesson_progress: true,

      },

    });



    if (!enrollment) {

      return {

        is_enrolled: false,

        progress: 0,

        status: null,

      };

    }



    return {

      is_enrolled: true,

      progress: enrollment.progress || 0,

      status: enrollment.status,

      enrollment_id: enrollment.id,

      enrolled_at: enrollment.enrolled_at,

    };

  }



  async markLessonComplete(lessonId: number, userId: number, courseId: number) {

    // Find enrollment

    const enrollment = await this.prisma.course_enrollments.findFirst({

      where: {

        course_id: courseId,

        student_id: userId,

      },

    });



    if (!enrollment) {

      throw new NotFoundException('Không tìm thấy đăng ký khóa học');

    }



    // Check if lesson exists

    const lesson = await this.prisma.lessons.findUnique({

      where: { id: lessonId },

    });



    if (!lesson) {

      throw new NotFoundException('Không tìm thấy bài học');

    }



    // Create or update lesson progress

    const existingProgress = await this.prisma.lesson_progress.findFirst({

      where: {

        enrollment_id: enrollment.id,

        lesson_id: lessonId,

      },

    });



    if (existingProgress) {

      // Update existing progress

      await this.prisma.lesson_progress.update({

        where: { id: existingProgress.id },

        data: {

          is_completed: true,

          progress: 100,

          last_updated_at: new Date(),

        },

      });

    } else {

      // Create new progress

      await this.prisma.lesson_progress.create({

        data: {

          enrollment_id: enrollment.id,

          lesson_id: lessonId,

          is_completed: true,

          progress: 100,

          last_updated_at: new Date(),

        },

      });

    }



    // Calculate course progress

    const allLessons = await this.prisma.lessons.findMany({

      where: {

        sections: {

          course_id: courseId,

        },

      },

    });



    const completedLessons = await this.prisma.lesson_progress.findMany({

      where: {

        enrollment_id: enrollment.id,

        is_completed: true,

      },

    });



    const totalLessons = allLessons.length;

    const completedCount = completedLessons.length;

    const progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;



    // Update enrollment progress

    const updatedEnrollment = await this.prisma.course_enrollments.update({

      where: { id: enrollment.id },

      data: {

        progress,

        status: progress >= 100 ? 'COMPLETED' : 'ACTIVE',

        completed_at: progress >= 100 ? new Date() : null,

      },

    });



    // Check if course is completed and issue certificate if needed

    let certificate: any = null;

    if (progress >= 80) {

      // Check if certificate already exists

      const existingCertificate = await this.prisma.certificates.findFirst({

        where: {

          student_id: userId,

          course_id: courseId,

        },

      });



      if (!existingCertificate) {

        // Get course and student info

        const [course, student] = await Promise.all([

          this.prisma.courses.findUnique({

            where: { id: courseId },

            include: {

              users_courses_instructor_idTousers: {

                select: {

                  full_name: true,

                }

              }

            }

          }),

          this.prisma.users.findUnique({ where: { id: userId } }),

        ]);



        if (course && student) {

          // Generate certificate code

          const certificateCode = `CERT-${courseId}-${userId}-${Date.now()}`;



          // Create certificate

          const newCertificate = await this.prisma.certificates.create({

            data: {

              student_id: userId,

              course_id: courseId,

              certificate_code: certificateCode,

              issued_at: new Date(),

            },

          });



          // Return certificate with additional info for frontend

          certificate = {

            ...newCertificate,

            student_name: student.full_name,

            course_title: course.title,

            instructor_name: course.users_courses_instructor_idTousers.full_name,

          };

        }

      }

    }



    return {

      success: true,

      progress,

      completed_lessons: completedCount,

      total_lessons: totalLessons,

      course_completed: progress >= 100,

      certificate,

    };

  }

}

