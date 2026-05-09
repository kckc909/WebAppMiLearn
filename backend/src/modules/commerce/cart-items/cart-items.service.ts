import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { CreatecartsItemDto } from './cart-items.dto.js';

@Injectable()
export class cart_itemsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreatecartsItemDto) {
    return this.prisma.cart_items.create({ data });
  }

  async findAll() {
    return this.prisma.cart_items.findMany({ include: { carts: true } });
  }

  async findById(id: number) {
    return this.prisma.cart_items.findUnique({ where: { id }, include: { carts: true } });
  }

  async findBycartsId(cartsId: number) {
    return this.prisma.cart_items.findMany({ where: { cart_id: cartsId } });
  }

  async delete(id: number) {
    return this.prisma.cart_items.delete({ where: { id } });
  }
}
