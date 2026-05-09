import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { courses_status } from '@prisma/client';
import { CoursesService } from '../courses/courses.service.js';

@Injectable()
export class InstructorsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly coursesService: CoursesService
  ) { }

  // Lấy danh sách khóa học của instructor
  async getInstructorCourses(instructorId: number, includeStats: boolean = false) {
    try {
      const instructor = await this.validateInstructor(instructorId);

      const courses = await this.prisma.courses.findMany({
        where: { instructor_id: instructorId },
        include: {
          course_categories: { select: { id: true, name: true } },
          course_enrollments: {
            select: {
              id: true,
              student_id: true,
              status: true,
              progress: true,
              enrolled_at: true
            }
          },
          course_reviews: {
            select: { rating: true, comment: true, created_at: true }
          },
          _count: {
            select: {
              course_enrollments: true,
              course_reviews: true,
              sections: true
            }
          }
        },
        orderBy: { created_at: 'desc' }
      });

      if (includeStats) {
        return courses.map(course => ({
          ...courses,
          stats: this.calculateCourseStats(course)
        }));
      }

      return courses;
    } catch (error) {
      console.error('Error in getInstructorCourses service:', error);
      throw error;
    }
  }

  // Lấy thống kê tổng quan của instructor
  async getInstructorDashboard(instructorId: number) {
    await this.validateInstructor(instructorId);

    const [courses, enrollments, revenue, reviews] = await Promise.all([
      this.prisma.courses.count({
        where: { instructor_id: instructorId }
      }),
      this.prisma.course_enrollments.count({
        where: {
          courses: { instructor_id: instructorId },
          status: 'ACTIVE'
        }
      }),
      this.prisma.invoices.aggregate({
        where: {
          status: 'PAID',
          invoice_details: {
            some: {
              item_type: 'COURSE'
            }
          }
        },
        _sum: { total_amount: true }
      }),
      this.prisma.course_reviews.aggregate({
        where: {
          courses: { instructor_id: instructorId }
        },
        _avg: { rating: true },
        _count: { rating: true }
      })
    ]);

    return {
      totalCourses: courses,
      totalStudents: enrollments,
      totalRevenue: revenue._sum.total_amount || 0,
      averageRating: reviews._avg.rating || 0,
      totalReviews: reviews._count.rating
    };
  }

  // Tạo khóa học mới với business logic cho instructor
  async createCourse(instructorId: number, courseData: any) {
    const instructor = await this.validateInstructor(instructorId);

    // Kiểm tra instructor đã được xác minh chưa
    // const verification = await this.prisma.instructorVerification.findFirst({
    //   where: { user_id: instructorId }
    // });

    // if (!verification || verification.status !== 'APPROVED') {
    //   throw new ForbiddenException('Bạn cần được xác minh là giảng viên trước khi tạo khóa học');
    // }

    // Validate business rules
    await this.validateCourseCreation(instructorId, courseData);

    // Gọi CoursesService để tạo course (reusing logic)
    return this.coursesService.create({
      ...courseData,
      instructor_id: instructorId
    });
  }

  // Cập nhật khóa học với quyền kiểm soát
  async updateCourse(instructorId: number, courseId: number, updateData: any) {
    await this.validateInstructor(instructorId);

    const course = await this.prisma.courses.findUnique({
      where: { id: courseId },
      select: { id: true, instructor_id: true, status: true }
    });

    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    if (course.instructor_id !== instructorId) {
      throw new ForbiddenException('Bạn không có quyền chỉnh sửa khóa học này');
    }

    // Business rules: không cho phép sửa một số trường khi đã published
    if (course.status === courses_status.PUBLISHED) {
      const restrictedFields = ['category_id', 'level'];
      const hasRestrictedFields = restrictedFields.some(field => updateData[field]);
      if (hasRestrictedFields) {
        throw new BadRequestException('Không thể thay đổi danh mục hoặc cấp độ khi khóa học đã được xuất bản');
      }
    }

    // Auto-generate slug nếu title thay đổi - để CoursesService xử lý

    // Log full course structure với sections, lessons, blocks
    try {
      const fullCourse = await this.prisma.courses.findUnique({
        where: { id: courseId },
        include: {
          course_categories: true,
          users_courses_instructor_idTousers: {
            select: {
              id: true,
              full_name: true,
              email: true,
              avatar_url: true
            }
          },
          sections: {
            orderBy: { order_index: 'asc' },
            include: {
              lessons: {
                orderBy: { order_index: 'asc' }
              }
            }
          }
        }
      });

      console.log('=== FULL COURSE STRUCTURE (JSON) ===');
      console.log(JSON.stringify(fullCourse, null, 2));
      console.log('====================================');
    } catch (logError) {
      console.error('Error logging course structure:', logError);
    }

    return this.coursesService.update(courseId, updateData);
  }

  // Nộp khóa học để duyệt
  async submitCourseForReview(instructorId: number, courseId: number) {
    await this.validateInstructor(instructorId);

    const course = await this.prisma.courses.findUnique({
      where: { id: courseId },
      include: {
        sections: { include: { lessons: true } }
      }
    });

    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    if (course.instructor_id !== instructorId) {
      throw new ForbiddenException('Bạn không có quyền thao tác với khóa học này');
    }

    if (course.status !== courses_status.DRAFT) {
      throw new BadRequestException('Chỉ có thể nộp khóa học ở trạng thái nháp');
    }

    // Validate course completeness
    await this.validateCourseCompleteness(course);

    return this.prisma.courses.update({
      where: { id: courseId },
      data: { status: courses_status.PENDING },
      include: {
        course_categories: true,
        users_courses_instructor_idTousers: {
          select: { id: true, full_name: true, email: true }
        }
      }
    });
  }

  // Lấy danh sách học viên của khóa học
  async getCourseStudents(instructorId: number, courseId: number, page: number = 1, limit: number = 10) {
    await this.validateInstructor(instructorId);

    const course = await this.prisma.courses.findUnique({
      where: { id: courseId },
      select: { id: true, instructor_id: true }
    });

    if (!course || course.instructor_id !== instructorId) {
      throw new ForbiddenException('Bạn không có quyền xem học viên của khóa học này');
    }

    const skip = (page - 1) * limit;

    const [students, total] = await this.prisma.$transaction([
      this.prisma.course_enrollments.findMany({
        where: { course_id: courseId },
        include: {
          users: {
            select: { id: true, full_name: true, email: true, avatar_url: true }
          },
          lesson_progress: {
            select: { lesson_id: true, is_completed: true, progress: true }
          }
        },
        orderBy: { enrolled_at: 'desc' },
        skip,
        take: limit
      }),
      this.prisma.course_enrollments.count({
        where: { course_id: courseId }
      })
    ]);

    return {
      data: students,
      pagination: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit)
      }
    };
  }

  // Private helper methods
  private async validateInstructor(instructorId: number) {
    const instructor = await this.prisma.users.findUnique({
      where: { id: instructorId },
      include: {
        user_profiles: true,
        instructor_verifications: {
          where: { status: 'APPROVED' }
        }
      }
    });

    if (!instructor || instructor.role !== 'INSTRUCTOR') {
      throw new NotFoundException('Không tìm thấy giảng viên');
    }

    return instructor;
  }

  private async validateCourseCreation(instructorId: number, courseData: any) {
    // Kiểm tra số lượng khóa học đang chờ duyệt
    const pendingCourses = await this.prisma.courses.count({
      where: {
        instructor_id: instructorId,
        status: courses_status.PENDING
      }
    });

    if (pendingCourses >= 5) {
      throw new BadRequestException('Bạn đã có quá nhiều khóa học đang chờ duyệt (tối đa 5)');
    }

    // Validate price
    if (courseData.price < 0) {
      throw new BadRequestException('Giá khóa học không được âm');
    }

    if (courseData.discount_price && courseData.discount_price >= courseData.price) {
      throw new BadRequestException('Giá khuyến mãi phải nhỏ hơn giá gốc');
    }
  }

  private async validateCourseCompleteness(course: any) {
    if (!course.title || !course.description) {
      throw new BadRequestException('Khóa học cần có tiêu đề và mô tả');
    }

    if (course.sections.length === 0) {
      throw new BadRequestException('Khóa học cần có ít nhất một chương học');
    }

    const totalLessons = course.sections.reduce((sum: number, sections: any) => sum + sections.lessons.length, 0);
    if (totalLessons === 0) {
      throw new BadRequestException('Khóa học cần có ít nhất một bài học');
    }
  }

  private calculateCourseStats(course: any) {
    const totalEnrollments = course.enrollments.length;
    const activeEnrollments = course.enrollments.filter((e: any) => e.status === 'ACTIVE').length;
    const averageProgress = totalEnrollments > 0
      ? course.enrollments.reduce((sum: number, e: any) => sum + e.progress, 0) / totalEnrollments
      : 0;
    const averageRating = course.reviews.length > 0
      ? course.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / course.reviews.length
      : 0;

    return {
      totalEnrollments,
      activeEnrollments,
      averageProgress,
      averageRating,
      totalReviews: course.reviews.length
    };
  }

  // Lấy thống kê chi tiết cho một khóa học
  async getCourseAnalytics(instructorId: number, courseId: number) {
    await this.validateInstructor(instructorId);

    const course = await this.prisma.courses.findUnique({
      where: { id: courseId },
      select: { id: true, instructor_id: true }
    });

    if (!course || course.instructor_id !== instructorId) {
      throw new ForbiddenException('Bạn không có quyền xem thống kê khóa học này');
    }

    // Get enrollments with progress
    const enrollments = await this.prisma.course_enrollments.findMany({
      where: { course_id: courseId },
      select: {
        id: true,
        progress: true,
        status: true,
        enrolled_at: true,
        completed_at: true
      }
    });

    // Get reviews
    const reviews = await this.prisma.course_reviews.findMany({
      where: { course_id: courseId },
      select: { rating: true }
    });

    // Get revenue from invoices
    const invoices = await this.prisma.invoices.findMany({
      where: {
        status: 'PAID',
        invoice_details: {
          some: {
            item_type: 'COURSE',
            item_id: courseId
          }
        }
      },
      select: {
        total_amount: true,
        paid_at: true
      }
    });

    // Calculate overview stats
    const totalStudents = enrollments.length;
    const activeStudents = enrollments.filter(e => e.status === 'ACTIVE').length;
    const completedStudents = enrollments.filter(e => e.status === 'COMPLETED').length;
    const completionRate = totalStudents > 0 ? (completedStudents / totalStudents) * 100 : 0;
    const avgProgress = totalStudents > 0
      ? enrollments.reduce((sum, e) => sum + e.progress, 0) / totalStudents
      : 0;
    const totalRevenue = invoices.reduce((sum, inv) => sum + Number(inv.total_amount), 0);
    const avgRating = reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

    // Calculate enrollment trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const enrollmentTrend: { month: string; students: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthKey = `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;

      const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
      const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);

      const studentsInMonth = enrollments.filter(e => {
        const enrolledDate = new Date(e.enrolled_at);
        return enrolledDate >= monthStart && enrolledDate <= monthEnd;
      }).length;

      enrollmentTrend.push({ month: monthKey, students: studentsInMonth });
    }

    // Calculate progress distribution
    const progressRanges = [
      { name: '0-25%', min: 0, max: 25, color: '#ef4444' },
      { name: '26-50%', min: 26, max: 50, color: '#f59e0b' },
      { name: '51-75%', min: 51, max: 75, color: '#3b82f6' },
      { name: '76-100%', min: 76, max: 100, color: '#22c55e' }
    ];

    const progressDistribution = progressRanges.map(range => ({
      name: range.name,
      value: enrollments.filter(e => e.progress >= range.min && e.progress <= range.max).length,
      color: range.color
    }));

    // Calculate revenue by month
    const revenueByMonth: { month: string; revenue: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthKey = `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;

      const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
      const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);

      const revenueInMonth = invoices
        .filter(inv => inv.paid_at && new Date(inv.paid_at) >= monthStart && new Date(inv.paid_at) <= monthEnd)
        .reduce((sum, inv) => sum + Number(inv.total_amount), 0);

      revenueByMonth.push({ month: monthKey, revenue: revenueInMonth });
    }

    return {
      overview: {
        totalStudents,
        activeStudents,
        completionRate: Math.round(completionRate),
        avgProgress: Math.round(avgProgress),
        totalRevenue,
        avgRating: Math.round(avgRating * 10) / 10
      },
      enrollmentTrend,
      progressDistribution,
      revenueByMonth
    };
  }

}
