import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreateinvoicesDetailDto, UpdateinvoicesDetailDto } from './invoice-details.dto.js';

@Injectable()
export class invoice_detailsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateinvoicesDetailDto) {
    return this.prisma.invoice_details.create({ data });
  }

  async findAll() {
    return this.prisma.invoice_details.findMany({ include: { invoices: true } });
  }

  async findById(id: number) {
    return this.prisma.invoice_details.findUnique({
      where: { id },
      include: { invoices: true },
    });
  }

  async findByinvoicesId(invoicesId: number) {
    return this.prisma.invoice_details.findMany({
      where: { invoice_id: invoicesId },
    });
  }

  async update(id: number, data: UpdateinvoicesDetailDto) {
    return this.prisma.invoice_details.update({ where: { id }, data });
  }

  async delete(id: number) {
    return this.prisma.invoice_details.delete({ where: { id } });
  }
}
