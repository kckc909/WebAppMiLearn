import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { course_categories } from '@prisma/client';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto.js';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  // Lấy toàn bộ danh sách danh mục
  async findAll(filters?: { is_active?: boolean; parent_id?: number }): Promise<course_categories[]> {
    const where: any = {};
    
    if (filters?.is_active !== undefined) {
      where.is_active = filters.is_active;
    }
    
    if (filters?.parent_id !== undefined) {
      where.parent_id = filters.parent_id;
    }

    return this.prisma.course_categories.findMany({
      where,
      include: {
        course_categories: true,
        other_course_categories: true,
        _count: {
          select: {
            courses: true,
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  }

  // Lấy chi tiết 1 danh mục theo ID
  async findById(id: number): Promise<course_categories> {
    const category = await this.prisma.course_categories.findUnique({
      where: { id },
      include: {
        other_course_categories: true,
        course_categories: true,
        courses: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail_url: true,
            price: true,
            discount_price: true,
            status: true,
          },
          where: {
            status: 'PUBLISHED'
          }
        },
        _count: {
          select: {
            courses: true,
          }
        }
      }
    });

    if (!category) {
      throw new NotFoundException(`Không tìm thấy danh mục với ID ${id}`);
    }

    return category;
  }

  // Lấy danh mục theo slug
  async findBySlug(slug: string): Promise<course_categories> {
    const category = await this.prisma.course_categories.findUnique({
      where: { slug },
      include: {
        course_categories: true,
        other_course_categories: true,
        courses: {
          select: {
            id: true,
            title: true,
            slug: true,
            thumbnail_url: true,
            price: true,
            discount_price: true,
            status: true,
          },
          where: {
            status: 'PUBLISHED'
          }
        },
        _count: {
          select: {
            courses: true,
          }
        }
      }
    });

    if (!category) {
      throw new NotFoundException(`Không tìm thấy danh mục với slug ${slug}`);
    }

    return category;
  }

  // Lấy danh mục cha (parent_id = null)
  async findRootCategories(): Promise<course_categories[]> {
    return this.prisma.course_categories.findMany({
      where: {
        parent_id: null,
        is_active: true
      },
      include: {
        other_course_categories: {
          where: {
            is_active: true
          }
        },
        _count: {
          select: {
            courses: true,
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  }

  // Tạo danh mục mới
  async create(createCategoryDto: CreateCategoryDto): Promise<course_categories> {
    // Kiểm tra slug đã tồn tại chưa
    const existingCategory = await this.prisma.course_categories.findUnique({
      where: { slug: createCategoryDto.slug }
    });

    if (existingCategory) {
      throw new BadRequestException('Slug này đã được sử dụng');
    }

    // Nếu có parent_id, kiểm tra parent có tồn tại không
    if (createCategoryDto.parent_id) {
      const parentCategory = await this.prisma.course_categories.findUnique({
        where: { id: createCategoryDto.parent_id }
      });

      if (!parentCategory) {
        throw new NotFoundException('Không tìm thấy danh mục cha');
      }
    }

    return this.prisma.course_categories.create({
      data: createCategoryDto,
      include: {
        course_categories: true,
        other_course_categories: true,
      }
    });
  }

  // Cập nhật danh mục
  async update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<course_categories> {
    const category = await this.prisma.course_categories.findUnique({ 
      where: { id } 
    });
    
    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục');
    }

    // Kiểm tra slug mới có bị trùng không
    if (updateCategoryDto.slug && updateCategoryDto.slug !== category.slug) {
      const slugExists = await this.prisma.course_categories.findUnique({
        where: { slug: updateCategoryDto.slug }
      });
      
      if (slugExists) {
        throw new BadRequestException('Slug này đã có danh mục khác sử dụng');
      }
    }

    // Kiểm tra không được set parent_id = chính nó
    if (updateCategoryDto.parent_id === id) {
      throw new BadRequestException('Danh mục không thể là cha của chính nó');
    }

    // Nếu có parent_id mới, kiểm tra parent có tồn tại không
    if (updateCategoryDto.parent_id) {
      const parentCategory = await this.prisma.course_categories.findUnique({
        where: { id: updateCategoryDto.parent_id }
      });

      if (!parentCategory) {
        throw new NotFoundException('Không tìm thấy danh mục cha');
      }
    }

    return this.prisma.course_categories.update({
      where: { id },
      data: updateCategoryDto,
      include: {
        course_categories: true,
        other_course_categories: true,
      }
    });
  }

  // Xóa danh mục
  async delete(id: number): Promise<{ message: string }> {
    const category = await this.prisma.course_categories.findUnique({ 
      where: { id },
      include: {
        other_course_categories: true,
        _count: {
          select: {
            courses: true
          }
        }
      }
    });
    
    if (!category) {
      throw new NotFoundException('Không tìm thấy danh mục để xóa');
    }

    // Không cho xóa nếu có danh mục con
    if (category.other_course_categories.length > 0) {
      throw new BadRequestException('Không thể xóa danh mục có danh mục con. Vui lòng xóa danh mục con trước.');
    }

    // Không cho xóa nếu có khóa học
    if (category._count.courses > 0) {
      throw new BadRequestException(`Không thể xóa danh mục có ${category._count.courses} khóa học. Vui lòng chuyển khóa học sang danh mục khác trước.`);
    }

    await this.prisma.course_categories.delete({
      where: { id }
    });

    return { message: 'Xóa danh mục thành công' };
  }

  // Lấy courses theo danh mục
  async getCoursesByCategory(categoryId: number) {
    return this.prisma.courses.findMany({
      where: { category_id: categoryId },
      include: {
        users_courses_instructor_idTousers: true,
        course_categories: true,
        sections: true,
        course_enrollments: true,
        course_reviews: true,
      },
    });
  }
}
