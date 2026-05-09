import { Module } from '@nestjs/common';
import { cart_itemsController as cart_itemsController } from './cart-items.controller.js';
import { cart_itemsService as cart_itemsService } from './cart-items.service.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [cart_itemsController],
  providers: [cart_itemsService, PrismaService],
  exports: [cart_itemsService],
})
export class cart_itemsModule {}
