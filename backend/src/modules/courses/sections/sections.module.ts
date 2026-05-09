import { Module } from '@nestjs/common';
import { SectionsService } from './sections.service.js';
import { SectionsController } from './sections.controller.js';
import { PrismaService } from '../../../prisma.service.js';

@Module({
  controllers: [SectionsController],
  providers: [SectionsService, PrismaService],
  exports: [SectionsService],
})
export class SectionsModule {}
