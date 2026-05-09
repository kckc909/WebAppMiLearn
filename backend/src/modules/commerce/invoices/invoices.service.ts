import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { invoices } from '@prisma/client';
import { CreateinvoicesDto, UpdateinvoicesDto } from './invoices.dto.js';

@Injectable()
export class invoicesService {
  constructor(private readonly prisma: PrismaService) { }

  async findAll(): Promise<invoices[]> {
    return this.prisma.invoices.findMany({
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            email: true,
          }
        },
        invoice_details: true,
      },
      orderBy: {
        issued_at: 'desc'
      }
    });
  }

  async findById(id: number): Promise<invoices> {
    const invoices = await this.prisma.invoices.findUnique({
      where: { id },
      include: {
        users: true,
        invoice_details: true,
      }
    });

    if (!invoices) {
      throw new NotFoundException(`Không tìm thấy hóa đơn với ID ${id}`);
    }

    return invoices;
  }

  async findByUserId(userId: number): Promise<any[]> {
    const invoices = await this.prisma.invoices.findMany({
      where: { user_id: userId },
      include: {
        invoice_details: true,
        users: {
          select: {
            id: true,
            full_name: true,
            email: true,
          }
        }
      },
      orderBy: {
        issued_at: 'desc'
      }
    });

    // Enrich invoices details with course information
    const enrichedinvoices = await Promise.all(
      invoices.map(async (invoices) => {
        const items = await Promise.all(
          invoices.invoice_details.map(async (detail) => {
            if (detail.item_type === 'COURSE') {
              const course = await this.prisma.courses.findUnique({
                where: { id: detail.item_id },
                select: {
                  id: true,
                  title: true,
                  price: true,
                }
              });

              return {
                id: detail.id,
                course_id: detail.item_id,
                course_title: course?.title || 'Khóa học không tồn tại',
                price: Number(detail.amount),
                original_price: course ? Number(course.price) : Number(detail.amount),
                discount_amount: course ? Number(course.price) - Number(detail.amount) : 0,
              };
            }
            return {
              id: detail.id,
              item_type: detail.item_type,
              item_id: detail.item_id,
              price: Number(detail.amount),
            };
          })
        );

        return {
          id: invoices.id,
          invoices_number: invoices.invoice_number,
          user_id: invoices.user_id,
          customer_name: invoices.users.full_name,
          customer_email: invoices.users.email,
          total_amount: Number(invoices.total_amount),
          subtotal: Number(invoices.subtotal),
          discount_amount: Number(invoices.discount),
          tax_amount: Number(invoices.tax),
          payment_method: invoices.payment_method,
          status: invoices.status.toLowerCase(),
          issued_at: invoices.issued_at,
          paid_at: invoices.paid_at,
          items,
        };
      })
    );

    return enrichedinvoices;
  }

  async create(createinvoicesDto: CreateinvoicesDto): Promise<invoices> {
    const invoicesNumber = `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    return this.prisma.invoices.create({
      data: {
        ...createinvoicesDto,
        invoice_number: invoicesNumber,
      },
      include: {
        users: true,
        invoice_details: true,
      }
    });
  }

  async update(id: number, updateinvoicesDto: UpdateinvoicesDto): Promise<invoices> {
    const invoices = await this.prisma.invoices.findUnique({ where: { id } });

    if (!invoices) {
      throw new NotFoundException('Không tìm thấy hóa đơn');
    }

    const dataToUpdate: any = { ...updateinvoicesDto };

    if (updateinvoicesDto.status === 'PAID' && !invoices.paid_at) {
      dataToUpdate.paid_at = new Date();
    }

    return this.prisma.invoices.update({
      where: { id },
      data: dataToUpdate,
      include: {
        users: true,
        invoice_details: true,
      }
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const invoices = await this.prisma.invoices.findUnique({ where: { id } });

    if (!invoices) {
      throw new NotFoundException('Không tìm thấy hóa đơn để xóa');
    }

    await this.prisma.invoices.delete({
      where: { id }
    });

    return { message: 'Xóa hóa đơn thành công' };
  }
}
