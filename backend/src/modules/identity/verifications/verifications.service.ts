import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service.js';
import { instructor_verifications, instructor_verifications_status } from '@prisma/client';
import { CreateVerificationDto, UpdateVerificationDto } from './verifications.dto.js';
import { UploadService } from '../../upload/upload.service.js';
import { getStorageContext } from '../../storage/storage-purposes.js';

@Injectable()
export class VerificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadService: UploadService,
  ) {}

  async findAll(): Promise<instructor_verifications[]> {
    return this.prisma.instructor_verifications.findMany({
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            email: true,
          }
        }
      },
      orderBy: {
        created_at: 'desc'
      }
    });
  }

  async findById(id: number): Promise<instructor_verifications> {
    const verification = await this.prisma.instructor_verifications.findUnique({
      where: { id },
      include: {
        users: true
      }
    });

    if (!verification) {
      throw new NotFoundException(`Không tìm thấy yêu cầu xác minh với ID ${id}`);
    }

    return verification;
  }

  async findByStatus(status: instructor_verifications_status): Promise<instructor_verifications[]> {
    return this.prisma.instructor_verifications.findMany({
      where: { status },
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            email: true,
          }
        }
      },
      orderBy: {
        created_at: 'desc'
      }
    });
  }

  async create(createDto: CreateVerificationDto): Promise<instructor_verifications> {
    const existingVerification = await this.prisma.instructor_verifications.findFirst({
      where: {
        user_id: createDto.user_id,
        status: 'PENDING'
      }
    });

    if (existingVerification) {
      throw new BadRequestException('Bạn đã có yêu cầu xác minh đang chờ xử lý');
    }

    return this.prisma.instructor_verifications.create({
      data: createDto,
      include: {
        users: {
          select: {
            id: true,
            full_name: true,
            email: true,
          }
        }
      }
    });
  }

  async update(id: number, updateDto: UpdateVerificationDto): Promise<instructor_verifications> {
    const verification = await this.prisma.instructor_verifications.findUnique({ where: { id } });
    
    if (!verification) {
      throw new NotFoundException('Không tìm thấy yêu cầu xác minh');
    }

    const dataToUpdate: any = { ...updateDto };
    
    if (updateDto.status && updateDto.status !== 'PENDING') {
      dataToUpdate.reviewed_at = new Date();
    }

    // Nếu status là APPROVED, cập nhật role của user thành INSTRUCTOR
    if (updateDto.status === 'APPROVED') {
      await this.prisma.users.update({
        where: { id: verification.user_id },
        data: { role: 'INSTRUCTOR' }
      });
      
      // Cập nhật reviewed_by nếu có
      if (updateDto.reviewed_by) {
        dataToUpdate.reviewed_by = updateDto.reviewed_by;
      }
    }

    return this.prisma.instructor_verifications.update({
      where: { id },
      data: dataToUpdate,
      include: {
        users: true
      }
    });
  }

  async delete(id: number): Promise<{ message: string }> {
    const verification = await this.prisma.instructor_verifications.findUnique({ where: { id } });

    if (!verification) {
      throw new NotFoundException('Không tìm thấy yêu cầu xác minh để xóa');
    }

    await this.prisma.instructor_verifications.delete({
      where: { id }
    });

    return { message: 'Xóa yêu cầu xác minh thành công' };
  }

  // Upload verification documents
  async uploadDocuments(userId: number, file: Express.Multer.File) {
    const user = await this.prisma.users.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    const context = getStorageContext.userVerification();
    const uploadedFile = await this.uploadService.uploadDocument(file, context.entity, context.purpose, userId);

    // Check if verification exists
    const existingVerification = await this.prisma.instructor_verifications.findFirst({
      where: { user_id: userId }
    });

    if (existingVerification && existingVerification.documents_url) {
      // Delete old documents
      await this.uploadService.deleteFile(existingVerification.documents_url);
    }

    // Update or create verification with new documents URL
    const verification = await this.prisma.instructor_verifications.upsert({
      where: { id: existingVerification?.id || -1 },
      update: { documents_url: uploadedFile.url },
      create: {
        user_id: userId,
        documents_url: uploadedFile.url,
      },
    });

    return uploadedFile;
  }

  // Delete verification documents
  async deleteDocuments(verificationId: number) {
    const verification = await this.prisma.instructor_verifications.findUnique({ where: { id: verificationId } });
    if (!verification) {
      throw new NotFoundException('Không tìm thấy yêu cầu xác minh');
    }

    if (verification.documents_url) {
      await this.uploadService.deleteFile(verification.documents_url);
    }

    await this.prisma.instructor_verifications.update({
      where: { id: verificationId },
      data: { documents_url: null },
    });

    return { message: 'Đã xóa tài liệu xác minh thành công' };
  }
}
