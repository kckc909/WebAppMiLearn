import { Module } from '@nestjs/common';
import { couponsService } from './coupons.service.js';
import { couponsController } from './coupons.controller.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [couponsController],
  providers: [couponsService, PrismaService],
  exports: [couponsService],
})
export class couponsModule {}
