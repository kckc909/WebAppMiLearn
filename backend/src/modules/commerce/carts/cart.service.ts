import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { carts } from '@prisma/client';
import { AddToCartDto } from './cart.dto.js';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async getCartByUserId(userId: number): Promise<any> {
    let cart = await this.prisma.carts.findUnique({
      where: { user_id: userId },
      include: {
        cart_items: {
          include: {
            // We'll manually fetch course data below
          }
        },
        _count: {
          select: {
            cart_items: true
          }
        }
      }
    });

    if (!cart) {
      cart = await this.prisma.carts.create({
        data: { user_id: userId },
        include: {
          cart_items: true,
          _count: {
            select: {
              cart_items: true
            }
          }
        }
      });
    }

    // Enrich cart items with course information
    const enrichedItems = await Promise.all(
      cart.cart_items.map(async (item) => {
        if (item.item_type === 'COURSE') {
          const course = await this.prisma.courses.findUnique({
            where: { id: item.item_id },
            select: {
              id: true,
              title: true,
              slug: true,
              thumbnail_url: true,
              price: true,
              discount_price: true,
              users_courses_instructor_idTousers: {
                select: {
                  id: true,
                  full_name: true,
                  username: true,
                }
              },
              _count: {
                select: {
                  course_enrollments: true,
                }
              }
            }
          });

          if (!course) {
            // Course not found, skip this item
            return null;
          }

          // Get course stats (rating, total_lessons)
          const reviews = await this.prisma.course_reviews.findMany({
            where: { course_id: course.id },
            select: { rating: true },
          });

          const averageRating = reviews.length > 0
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
            : 0;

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
            id: item.id,
            course_id: course.id,
            title: course.title,
            slug: course.slug,
            thumbnail: course.thumbnail_url,
            instructor_name: course.users_courses_instructor_idTousers.full_name,
            instructor_username: course.users_courses_instructor_idTousers.username,
            price: Number(course.price),
            discount_price: Number(course.discount_price ?? course.price),
            rating: Math.round(averageRating * 10) / 10,
            total_students: course._count.course_enrollments,
            total_lessons: totalLessons,
            added_at: item.added_at,
          };
        }

        return null;
      })
    );

    // Filter out null items (courses that don't exist)
    const validItems = enrichedItems.filter(item => item !== null);

    return {
      id: cart.id,
      user_id: cart.user_id,
      items: validItems,
      item_count: validItems.length,
    };
  }

  async addToCart(addToCartDto: AddToCartDto): Promise<any> {
    const cart = await this.getCartByUserId(addToCartDto.user_id);

    // Check if course exists
    if (addToCartDto.item_type === 'COURSE') {
      const course = await this.prisma.courses.findUnique({
        where: { id: addToCartDto.item_id }
      });

      if (!course) {
        throw new NotFoundException('Không tìm thấy khóa học');
      }

      // Check if user already enrolled
      const enrollment = await this.prisma.course_enrollments.findFirst({
        where: {
          course_id: addToCartDto.item_id,
          student_id: addToCartDto.user_id,
        }
      });

      if (enrollment) {
        throw new BadRequestException('Bạn đã đăng ký khóa học này rồi');
      }
    }

    const existingItem = await this.prisma.cart_items.findFirst({
      where: {
        cart_id: cart.id,
        item_type: addToCartDto.item_type,
        item_id: addToCartDto.item_id
      }
    });

    if (existingItem) {
      throw new BadRequestException('Item đã có trong giỏ hàng');
    }

    await this.prisma.cart_items.create({
      data: {
        cart_id: cart.id,
        item_type: addToCartDto.item_type,
        item_id: addToCartDto.item_id
      }
    });

    return this.getCartByUserId(addToCartDto.user_id);
  }

  async removeFromCart(userId: number, cartItemId: number): Promise<any> {
    const cart = await this.getCartByUserId(userId);

    const cartItem = await this.prisma.cart_items.findFirst({
      where: {
        id: cartItemId,
        cart_id: cart.id
      }
    });

    if (!cartItem) {
      throw new NotFoundException('Không tìm thấy item trong giỏ hàng');
    }

    await this.prisma.cart_items.delete({
      where: { id: cartItemId }
    });

    return this.getCartByUserId(userId);
  }

  async clearCart(userId: number): Promise<{ message: string }> {
    const cart = await this.getCartByUserId(userId);

    await this.prisma.cart_items.deleteMany({
      where: { cart_id: cart.id }
    });

    return { message: 'Đã xóa toàn bộ giỏ hàng' };
  }
}
