import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../prisma.service.js";
import { CreateCourseDto, UpdateCourseDto } from "./courses.dto.js";
import { SyncCourseStructureDto } from './courses-structure.dto.js';

@Injectable()
export class CoursesService {

    constructor(
        private readonly prisma: PrismaService
    ) { }

    async getAll(filters?: {
        category_id?: number;
        instructor_id?: number;
        search?: string;
        status?: string;
        is_featured?: boolean;
    }) {
        const where: any = {};

        if (filters?.category_id) where.category_id = filters.category_id;
        if (filters?.instructor_id) where.instructor_id = filters.instructor_id;
        if (filters?.status) where.status = filters.status;
        if (filters?.is_featured !== undefined) where.is_featured = filters.is_featured;

        if (filters?.search) {
            where.OR = [
                { title: { contains: filters.search } },
                { short_description: { contains: filters.search } },
            ];
        }

        const coursesFound = await this.prisma.courses.findMany({
            where,
            include: {
                users_courses_instructor_idTousers: {
                    select: {
                        id: true,
                        full_name: true,
                        avatar_url: true,
                        email: true,
                    },
                },
                course_categories: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        icon: true,
                    },
                },
                sections: {
                    select: {
                        lessons: {
                            select: {
                                id: true,
                            },
                        },
                    },
                },
                _count: {
                    select: {
                        course_enrollments: true,
                        course_reviews: true,
                        sections: true,
                    },
                },
            },
            orderBy: { created_at: 'desc' },
        });

        const coursesWithStats = coursesFound.map(course => {
            const allLessons = course.sections?.flatMap(section => section.lessons) || [];
            const actualLessonsCount = allLessons.length;
            const actualDuration = allLessons.reduce((sum, lesson) => sum + (0), 0);
            return {
                ...course,
                // Add computed stats as separate properties if needed
                computed_total_lessons: actualLessonsCount,
                computed_total_duration: actualDuration,
            };
        });

        return coursesWithStats;
    }

    async getCatalog() {
        const courses = await this.prisma.courses.findMany({
            where: {
                status: 'PUBLISHED',
            },
            select: {
                id: true,
                title: true,
                slug: true,
                short_description: true,
                thumbnail_url: true,
                price: true,
                discount_price: true,
                level: true,
                language: true,
                status: true,
                created_at: true,
                updated_at: true,
                users_courses_instructor_idTousers: {
                    select: {
                        id: true,
                        full_name: true,
                        avatar_url: true,
                    },
                },
                course_categories: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        icon: true,
                    },
                },
                _count: {
                    select: {
                        course_enrollments: true,
                        course_reviews: true,
                    },
                },
            },
            orderBy: { created_at: 'desc' },
        });

        // Calculate rating and additional stats for each course
        const coursesWithStats = await Promise.all(
            courses.map(async (course) => {
                // Get reviews to calculate average rating
                const reviews = await this.prisma.course_reviews.findMany({
                    where: { course_id: course.id },
                    select: { rating: true },
                });

                const totalReviews = reviews.length;
                const averageRating = totalReviews > 0
                    ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
                    : 0;

                // Get total lessons count
                const sections = await this.prisma.sections.findMany({
                    where: { course_id: course.id },
                    select: {
                        _count: {
                            select: { lessons: true },
                        },
                    },
                });

                const totalLessons = sections.reduce((sum, s) => sum + s._count.lessons, 0);

                return {
                    ...course,
                    rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
                    total_reviews: totalReviews,
                    total_students: course._count.course_enrollments,
                    total_lessons: totalLessons,
                };
            })
        );

        return coursesWithStats;
    }

    async getById(id: number) {
        const courseFound = await this.prisma.courses.findUnique({
            where: { id },
            include: {
                users_courses_instructor_idTousers: {
                    select: {
                        id: true,
                        full_name: true,
                        avatar_url: true,
                        email: true,
                        user_profiles: {
                            select: {
                                bio: true,
                            },
                        },
                    },
                },
                course_categories: true,
                sections: {
                    include: {
                        lessons: {
                            orderBy: { order_index: 'asc' },
                        },
                        _count: {
                            select: {
                                lessons: true,
                            },
                        },
                    },
                    orderBy: { order_index: 'asc' },
                },
                _count: {
                    select: {
                        course_enrollments: true,
                        course_reviews: true,
                    },
                },
            },
        });

        if (!courseFound) {
            return null;
        }

        // Calculate course rating
        const reviews = await this.prisma.course_reviews.findMany({
            where: { course_id: id },
            select: { rating: true },
        });

        const totalReviews = reviews.length;
        const averageRating = totalReviews > 0
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
            : 0;

        // Calculate total lessons
        const totalLessons = courseFound.sections.reduce((sum, s) => sum + s._count.lessons, 0);

        // Tính toán thông tin instructor
        if (courseFound.instructor_id) {
            const instructorId = courseFound.instructor_id;

            // Đếm tổng số học viên của instructor (từ tất cả khóa học)
            const totalStudents = await this.prisma.course_enrollments.count({
                where: {
                    courses: {
                        instructor_id: instructorId,
                    },
                },
            });

            // Đếm tổng số khóa học của instructor
            const totalCourses = await this.prisma.courses.count({
                where: {
                    instructor_id: instructorId,
                    status: { not: 'DRAFT' },
                },
            });

            // Tính rating trung bình của instructor (từ tất cả reviews của các khóa học)
            const instructorReviews = await this.prisma.course_reviews.findMany({
                where: {
                    courses: {
                        instructor_id: instructorId,
                    },
                },
                select: {
                    rating: true,
                },
            });

            const avgRating = instructorReviews.length > 0
                ? instructorReviews.reduce((sum, r) => sum + r.rating, 0) / instructorReviews.length
                : 0;

            // Thêm thông tin vào instructor object
            const instructorData = courseFound.users_courses_instructor_idTousers as any;
            instructorData.total_students = totalStudents;
            instructorData.total_courses = totalCourses;
            instructorData.rating = Math.round(avgRating * 10) / 10;
            instructorData.bio = instructorData.user_profiles?.bio;
            instructorData.title = 'Giảng viên';
        }

        // Add computed stats to course
        return {
            ...courseFound,
            rating: Math.round(averageRating * 10) / 10,
            total_reviews: totalReviews,
            total_students: courseFound._count.course_enrollments,
            total_lessons: totalLessons,
            _count: {
                ...courseFound._count,
                sections: courseFound.sections.length,
            },
        };
    }

    async create(body: CreateCourseDto) {
        const slug = this.generateSlug(body.title);

        const created = await this.prisma.courses.create({
            data: {
                instructor_id: body.instructor_id,
                category_id: body.category_id,
                title: body.title,
                slug,
                short_description: body.short_description,
                description: body.description,
                level: (body.level as any) || 'ALL_LEVELS',
                language: body.language || 'vi',
                price: body.price || 0,
                discount_price: body.discount_price || 0,
                thumbnail_url: body.thumbnail_url,
                status: 'DRAFT',
                updated_at: new Date(),
            },
        });

        return created;
    }

    async update(id: number, body: UpdateCourseDto) {
        const { id: bodyId, instructor_id, category_id, created_at, updated_at, deleted_at, ...data } = body as any;

        // Map thumbnail to thumbnail_url if provided
        if (data.thumbnail !== undefined) {
            data.thumbnail_url = data.thumbnail;
            delete data.thumbnail;
        }

        const updated = await this.prisma.courses.update({
            where: { id },
            data: {
                ...data,
                updated_at: new Date(),
            },
        });

        return updated;
    }

    async delete(id: number) {
        const deleted = await this.prisma.courses.delete({
            where: { id },
        });

        return deleted;
    }

    async getSections(courseId: number) {
        const sections = await this.prisma.sections.findMany({
            where: {
                course_id: courseId,
            },
            include: {
                lessons: {
                    orderBy: { order_index: 'asc' },
                    select: {
                        id: true,
                        title: true,
                        order_index: true,
                        allow_preview: true,
                        lesson_type: true,
                    }
                },
            },
            orderBy: { order_index: 'asc' },
        });

        return sections;
    }

    async getReviews(courseId: number) {
        const reviews = await this.prisma.course_reviews.findMany({
            where: {
                course_id: courseId,
            },
            include: {
                users: {
                    select: {
                        id: true,
                        full_name: true,
                        avatar_url: true,
                    },
                },
            },
            orderBy: { created_at: 'desc' },
        });

        return reviews;
    }

    async addReview(courseId: number, studentId: number, rating: number, comment: string) {
        const review = await this.prisma.course_reviews.create({
            data: {
                course_id: courseId,
                user_id: studentId,
                rating,
                comment,
            },
        });

        // Update course stats
        const stats = await this.prisma.course_reviews.aggregate({
            where: { course_id: courseId },
            _avg: { rating: true },
            _count: true,
        });

        // Consider adding these fields to Course model if needed
        await this.prisma.courses.update({
            where: { id: courseId },
            data: {
                // No rating fields available in current schema
            },
        });

        return review;
    }

    async enroll(courseId: number, studentId: number) {
        const enrollment = await this.prisma.course_enrollments.create({
            data: {
                student_id: studentId,
                course_id: courseId,
                status: 'ACTIVE',
                progress: 0,
            },
        });

        // Update course total_students
        // Consider adding this field or use enrollments count
        await this.prisma.courses.update({
            where: { id: courseId },
            data: {
                // No total_students field available in current schema
            },
        });

        return enrollment;
    }

    async submitForReview(courseId: number, instructorId: number) {
        // Verify instructor owns this course
        const course = await this.prisma.courses.findFirst({
            where: {
                id: courseId,
                instructor_id: instructorId,
            },
        });

        if (!course) {
            throw new Error('Course not found or you do not have permission');
        }

        if (course.status !== 'DRAFT' && course.status !== 'REJECTED') {
            throw new Error('Only DRAFT or REJECTED courses can be submitted');
        }

        const updated = await this.prisma.courses.update({
            where: { id: courseId },
            data: {
                status: 'PENDING',
                submitted_at: new Date(),
            },
        });

        return updated;
    }

    async withdrawSubmission(courseId: number, instructorId: number) {
        // Verify instructor owns this course
        const course = await this.prisma.courses.findFirst({
            where: {
                id: courseId,
                instructor_id: instructorId,
            },
        });

        if (!course) {
            throw new Error('Course not found or you do not have permission');
        }

        if (course.status !== 'PENDING') {
            throw new Error('Only PENDING courses can be withdrawn');
        }

        const updated = await this.prisma.courses.update({
            where: { id: courseId },
            data: {
                status: 'DRAFT',
                submitted_at: null, // Clear submission timestamp
            },
        });

        return updated;
    }

    async approveCourse(courseId: number, adminId: number) {
        const course = await this.prisma.courses.findUnique({
            where: { id: courseId },
        });

        if (!course) {
            throw new Error('Course not found');
        }

        if (course.status !== 'PENDING') {
            throw new Error('Only PENDING courses can be approved');
        }

        // If this is a version update, archive the parent course
        if (course.parent_course_id) {
            await this.prisma.courses.update({
                where: { id: course.parent_course_id },
                data: { status: 'ARCHIVED' },
            });
        }

        const updated = await this.prisma.courses.update({
            where: { id: courseId },
            data: {
                status: 'PUBLISHED',
                reviewed_at: new Date(),
                reviewed_by: adminId,
            },
        });

        return updated;
    }

    async rejectCourse(courseId: number, adminId: number, reason: string) {
        const course = await this.prisma.courses.findUnique({
            where: { id: courseId },
        });

        if (!course) {
            throw new Error('Course not found');
        }

        if (course.status !== 'PENDING') {
            throw new Error('Only PENDING courses can be rejected');
        }

        if (!reason || reason.trim().length === 0) {
            throw new Error('Rejection reason is required');
        }

        const updated = await this.prisma.courses.update({
            where: { id: courseId },
            data: {
                status: 'REJECTED',
                rejection_reason: reason,
                reviewed_at: new Date(),
                reviewed_by: adminId,
            },
        });

        return updated;
    }

    async getPendingCourses() {
        const courses = await this.prisma.courses.findMany({
            where: {
                status: 'PENDING',
                // deleted_at field doesn't exist in schema
            },
            include: {
                users_courses_instructor_idTousers: {
                    select: {
                        id: true,
                        full_name: true,
                        avatar_url: true,
                        email: true,
                    },
                },
                course_categories: {
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        icon: true,
                    },
                },
                _count: {
                    select: {
                        course_enrollments: true,
                    },
                },
            },
            orderBy: { created_at: 'asc' }, // Oldest first (submitted_at doesn't exist)
        });

        return courses;
    }

    async syncStructure(courseId: number, data: SyncCourseStructureDto) {
        console.log('[CoursesService] Syncing course structure:', { courseId, sectionsCount: data.sections.length });

        // Check if course exists
        const existingCourse = await this.prisma.courses.findUnique({
            where: { id: courseId },
            include: {
                sections: {
                    include: { lessons: true },
                    orderBy: { order_index: 'asc' }
                }
            }
        });

        if (!existingCourse) {
            throw new Error('Không tìm thấy khóa học');
        }

        const result: any = {
            updatedSections: [],
            createdSections: [],
            updatedLessons: [],
            createdLessons: [],
            deletedSections: [],
            deletedLessons: []
        };

        try {
            // Use transaction for atomic operations
            const updatedCourse = await this.prisma.$transaction(async (tx) => {
                // Get existing sections and lessons for comparison
                const existingSectionIds = existingCourse.sections.map(s => s.id);
                const incomingSectionIds = data.sections
                    .filter(s => s.id && String(s.id).startsWith('temp_') === false)
                    .map(s => parseInt(String(s.id)));

                // Find sections to delete (exist in DB but not in incoming data)
                const sectionsToDelete = existingSectionIds.filter(id => !incomingSectionIds.includes(id));

                // Delete removed sections and their lessons
                if (sectionsToDelete.length > 0) {
                    await tx.sections.deleteMany({
                        where: {
                            id: { in: sectionsToDelete },
                            course_id: courseId
                        }
                    });
                    result.deletedSections = sectionsToDelete;
                }

                // Process each section
                const processedSections: any[] = [];
                const tempToRealSectionIds = new Map();

                for (const sectionData of data.sections) {
                    const isTempSection = sectionData.id && String(sectionData.id).startsWith('temp_');

                    let processedSection;
                    if (isTempSection) {
                        // Create new section
                        processedSection = await tx.sections.create({
                            data: {
                                course_id: courseId,
                                title: sectionData.title || 'Chương mới',
                                order_index: sectionData.order_index || 0,
                                description: sectionData.description || ''
                            },
                            include: { lessons: true }
                        });

                        tempToRealSectionIds.set(sectionData.id, processedSection.id);
                        result.createdSections.push(processedSection);
                    } else if (sectionData.id) {
                        // Update existing section
                        processedSection = await tx.sections.update({
                            where: { id: parseInt(sectionData.id as string) },
                            data: {
                                title: sectionData.title,
                                order_index: sectionData.order_index,
                                description: sectionData.description
                            },
                            include: { lessons: true }
                        });
                        result.updatedSections.push(processedSection);
                    } else {
                        throw new Error('Section must have either temp ID or real ID');
                    }

                    // Process lessons for this section
                    if (sectionData.lessons && sectionData.lessons.length > 0) {
                        const existingLessonIds = processedSection.lessons.map(l => l.id);
                        const incomingLessonIds = sectionData.lessons
                            .filter(l => l.id && String(l.id).startsWith('temp_') === false)
                            .map(l => parseInt(String(l.id)));

                        // Delete removed lessons
                        const lessonsToDelete = existingLessonIds.filter(id => !incomingLessonIds.includes(id));
                        if (lessonsToDelete.length > 0) {
                            await tx.lessons.deleteMany({
                                where: {
                                    id: { in: lessonsToDelete },
                                    section_id: processedSection.id
                                }
                            });
                            result.deletedLessons = lessonsToDelete;
                        }

                        // Process each lesson
                        for (const lessonData of sectionData.lessons) {
                            const isTempLesson = lessonData.id && String(lessonData.id).startsWith('temp_');

                            if (isTempLesson) {
                                // Create new lesson
                                const newLesson = await tx.lessons.create({
                                    data: {
                                        section_id: processedSection.id,
                                        title: lessonData.title || 'Bài học mới',
                                        order_index: lessonData.order_index || 0,
                                        lesson_type: (lessonData.lesson_type as any) || 'NORMAL',
                                        layout_preset: lessonData.layout_preset || 'single',
                                        blocks: lessonData.blocks || [],
                                        // metadata: lessonData.metadata || {},
                                        allow_preview: lessonData.allow_preview || false
                                    }
                                });
                                result.createdLessons.push(newLesson);
                            } else if (lessonData.id) {
                                // Update existing lesson
                                const updatedLesson = await tx.lessons.update({
                                    where: { id: parseInt(lessonData.id as string) },
                                    data: {
                                        title: lessonData.title,
                                        order_index: lessonData.order_index,
                                        lesson_type: lessonData.lesson_type as any,
                                        layout_preset: lessonData.layout_preset,
                                        blocks: lessonData.blocks,
                                        // metadata: lessonData.metadata as any,
                                        allow_preview: lessonData.allow_preview
                                    }
                                });
                                result.updatedLessons.push(updatedLesson);
                            }
                        }
                    }

                    processedSections.push(processedSection);
                }

                // Update course basic info if provided
                if (data.course_updates) {
                    await tx.courses.update({
                        where: { id: courseId },
                        data: data.course_updates
                    });
                }

                // Return updated course with full structure
                return await tx.courses.findUnique({
                    where: { id: courseId },
                    include: {
                        sections: {
                            include: { lessons: true },
                            orderBy: { order_index: 'asc' }
                        }
                    }
                });
            });

            console.log('[CoursesService] Course structure synced successfully:', result);
            return {
                success: true,
                data: updatedCourse,
                changes: result
            };

        } catch (error) {
            console.error('[CoursesService] Error syncing course structure:', error);
            throw new Error(`Lỗi khi cập nhật cấu trúc khóa học: ${error.message}`);
        }
    }

    private generateSlug(title: string): string {
        return title
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ð/g, 'd')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
}