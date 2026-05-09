import { Module } from '@nestjs/common';
import { VerificationsService } from './verifications.service.js';
import { VerificationsController } from './verifications.controller.js';
import { PrismaService } from '../../../prisma.service.js';
import { UploadModule } from '../../upload/upload.module.js';

@Module({
  imports: [UploadModule],
  controllers: [VerificationsController],
  providers: [VerificationsService, PrismaService],
  exports: [VerificationsService],
})
export class VerificationsModule {}
