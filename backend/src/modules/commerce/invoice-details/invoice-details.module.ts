import { Module } from '@nestjs/common';
import { invoice_detailsController } from './invoice-details.controller.js';
import { invoice_detailsService } from './invoice-details.service.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [invoice_detailsController],
  providers: [invoice_detailsService, PrismaService],
  exports: [invoice_detailsService],
})
export class invoice_detailsModule {}
