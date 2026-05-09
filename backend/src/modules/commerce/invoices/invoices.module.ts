import { Module } from '@nestjs/common';
import { invoicesService } from './invoices.service.js';
import { invoicesController } from './invoices.controller.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [invoicesController],
  providers: [invoicesService, PrismaService],
  exports: [invoicesService],
})
export class invoicesModule { }
