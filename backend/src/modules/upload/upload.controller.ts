import {
  Controller,
  Post,
  Delete,
  Get,
  Body,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  BadRequestException,
  Query,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service.js';
import { STORAGE_ENTITIES, STORAGE_PURPOSES, getStorageContext } from '../storage/storage-purposes.js';

@Controller('api/upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  /**
   * Upload single image
   * POST /api/upload/image
   * Body: { entity?, purpose?, entityId? }
   */
  @Post('image')
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    console.log('📤 Upload image request:', {
      entity: finalEntity,
      purpose: finalPurpose,
      entityId: finalEntityId,
      fileName: file.originalname
    });
    
    const uploadedFile = await this.uploadService.uploadImage(file, finalEntity, finalPurpose, finalEntityId);

    return {
      success: true,
      message: 'Image uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload single video
   * POST /api/upload/video
   * Body: { entity?, purpose?, entityId? }
   */
  @Post('video')
  @UseInterceptors(FileInterceptor('file'))
  async uploadVideo(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.uploadVideo(file, finalEntity, finalPurpose, finalEntityId);

    return {
      success: true,
      message: 'Video uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload single document
   * POST /api/upload/document
   * Body: { entity?, purpose?, entityId? }
   */
  @Post('document')
  @UseInterceptors(FileInterceptor('file'))
  async uploadDocument(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.uploadDocument(file, finalEntity, finalPurpose, finalEntityId);

    return {
      success: true,
      message: 'Document uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload avatar (always goes to users/avatars with user_id)
   * POST /api/upload/avatar
   * Body: { userId }
   */
  @Post('avatar')
  @UseInterceptors(FileInterceptor('file'))
  async uploadAvatar(
    @UploadedFile() file: Express.Multer.File,
    @Body('userId') userId: number
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    if (!userId) {
      throw new BadRequestException('User ID is required');
    }

    const uploadedFile = await this.uploadService.uploadAvatar(file, userId);

    return {
      success: true,
      message: 'Avatar uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload any file
   * POST /api/upload/file
   * Body: { entity?, purpose?, entityId? }
   */
  @Post('file')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.uploadFile(file, finalEntity, finalPurpose, finalEntityId);

    return {
      success: true,
      message: 'File uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload multiple files
   * POST /api/upload/multiple
   * Body: { entity?, purpose?, entityId? }
   */
  @Post('multiple')
  @UseInterceptors(FilesInterceptor('files', 10)) // Max 10 files
  async uploadMultiple(
    @UploadedFiles() files: Express.Multer.File[],
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFiles = await this.uploadService.uploadMultipleFiles(files, finalEntity, finalPurpose, finalEntityId);

    return {
      success: true,
      message: `${uploadedFiles.length} files uploaded successfully`,
      files: uploadedFiles,
    };
  }

  /**
   * Delete file
   * DELETE /api/upload/file
   */
  @Delete('file')
  async deleteFile(@Body('fileUrl') fileUrl: string) {
    if (!fileUrl) {
      throw new BadRequestException('File URL is required');
    }

    await this.uploadService.deleteFile(fileUrl);

    return {
      success: true,
      message: 'File deleted successfully',
    };
  }

  /**
   * Delete multiple files
   * DELETE /api/upload/multiple
   */
  @Delete('multiple')
  async deleteMultiple(@Body('fileUrls') fileUrls: string[]) {
    if (!fileUrls || fileUrls.length === 0) {
      throw new BadRequestException('File URLs are required');
    }

    await this.uploadService.deleteMultipleFiles(fileUrls);

    return {
      success: true,
      message: `${fileUrls.length} files deleted successfully`,
    };
  }

  /**
   * Get storage info
   * GET /api/upload/info
   */
  @Get('info')
  async getStorageInfo() {
    const info = await this.uploadService.getStorageInfo();
    return info;
  }

  /**
   * List files
   * GET /api/upload/files?type=images
   */
  @Get('files')
  async listFiles(@Query('type') type?: string) {
    const files = await this.uploadService.listFiles(type);
    return files;
  }

  /**
   * Upload course thumbnail (specific endpoint for course thumbnails)
   * POST /api/upload/course-thumbnail
   * Body: { courseId, oldThumbnailUrl? }
   */
  @Post('course-thumbnail')
  @UseInterceptors(FileInterceptor('file'))
  async uploadCourseThumbnail(
    @UploadedFile() file: Express.Multer.File,
    @Body('courseId') courseId: number,
    @Body('oldThumbnailUrl') oldThumbnailUrl?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    if (!courseId) {
      throw new BadRequestException('Course ID is required');
    }

    // Use safe update method instead of manual delete
    const uploadedFile = await this.uploadService.updateCourseThumbnail(
      file,
      oldThumbnailUrl,
      courseId
    );

    return {
      success: true,
      message: 'Course thumbnail uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Update file - Generic update endpoint
   * POST /api/upload/update-file
   * Body: { entity?, purpose?, entityId?, oldFileUrl? }
   */
  @Post('update-file')
  @UseInterceptors(FileInterceptor('file'))
  async updateFile(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string,
    @Body('oldFileUrl') oldFileUrl?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.updateFile(
      file,
      oldFileUrl,
      finalEntity,
      finalPurpose,
      finalEntityId
    );

    return {
      success: true,
      message: 'File updated successfully',
      file: uploadedFile,
    };
  }

  /**
   * Update image
   * POST /api/upload/update-image
   * Body: { entity?, purpose?, entityId?, oldFileUrl? }
   */
  @Post('update-image')
  @UseInterceptors(FileInterceptor('file'))
  async updateImage(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string,
    @Body('oldFileUrl') oldFileUrl?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.updateImage(
      file,
      oldFileUrl,
      finalEntity,
      finalPurpose,
      finalEntityId
    );

    return {
      success: true,
      message: 'Image updated successfully',
      file: uploadedFile,
    };
  }

  /**
   * Update video
   * POST /api/upload/update-video
   * Body: { entity?, purpose?, entityId?, oldFileUrl? }
   */
  @Post('update-video')
  @UseInterceptors(FileInterceptor('file'))
  async updateVideo(
    @UploadedFile() file: Express.Multer.File,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string,
    @Body('oldFileUrl') oldFileUrl?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.updateVideo(
      file,
      oldFileUrl,
      finalEntity,
      finalPurpose,
      finalEntityId
    );

    return {
      success: true,
      message: 'Video updated successfully',
      file: uploadedFile,
    };
  }

  /**
   * Update avatar
   * POST /api/upload/update-avatar
   * Body: { userId, oldAvatarUrl? }
   */
  @Post('update-avatar')
  @UseInterceptors(FileInterceptor('file'))
  async updateAvatar(
    @UploadedFile() file: Express.Multer.File,
    @Body('userId') userId: number,
    @Body('oldAvatarUrl') oldAvatarUrl?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    if (!userId) {
      throw new BadRequestException('User ID is required');
    }

    const uploadedFile = await this.uploadService.updateAvatar(
      file,
      oldAvatarUrl,
      userId
    );

    return {
      success: true,
      message: 'Avatar updated successfully',
      file: uploadedFile,
    };
  }

  /**
   * Update lesson video
   * POST /api/upload/update-lesson-video
   * Body: { lessonId, oldVideoUrl? }
   */
  @Post('update-lesson-video')
  @UseInterceptors(FileInterceptor('file'))
  async updateLessonVideo(
    @UploadedFile() file: Express.Multer.File,
    @Body('lessonId') lessonId: number,
    @Body('oldVideoUrl') oldVideoUrl?: string
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    if (!lessonId) {
      throw new BadRequestException('Lesson ID is required');
    }

    const uploadedFile = await this.uploadService.updateLessonVideo(
      file,
      oldVideoUrl,
      lessonId
    );

    return {
      success: true,
      message: 'Lesson video updated successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload lesson video (specific endpoint for lesson videos)
   * POST /api/upload/lesson-video
   * Body: { lessonId }
   */
  @Post('lesson-video')
  @UseInterceptors(FileInterceptor('file'))
  async uploadLessonVideo(
    @UploadedFile() file: Express.Multer.File,
    @Body('lessonId') lessonId: number
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    if (!lessonId) {
      throw new BadRequestException('Lesson ID is required');
    }

    const uploadedFile = await this.uploadService.uploadLessonVideo(file, lessonId);

    return {
      success: true,
      message: 'Lesson video uploaded successfully',
      file: uploadedFile,
    };
  }

  /**
   * Upload image from base64 string (for CKEditor)
   * POST /api/upload/base64-image
   * Body: { base64, entity?, purpose?, entityId? }
   */
  @Post('base64-image')
  async uploadBase64Image(
    @Body('base64') base64: string,
    @Body('entity') entity?: string,
    @Body('purpose') purpose?: string,
    @Body('entityId') entityId?: string
  ) {
    if (!base64) {
      throw new BadRequestException('Base64 string is required');
    }

    const finalEntity = entity || STORAGE_ENTITIES.OTHERS;
    const finalPurpose = purpose || STORAGE_PURPOSES.OTHER_FILE;
    const finalEntityId = entityId ? parseInt(entityId, 10) : undefined;

    const uploadedFile = await this.uploadService.uploadImageFromBase64(base64, finalEntity, finalPurpose, finalEntityId);

    return {
      success: true,
      message: 'Image uploaded successfully',
      file: uploadedFile,
    };
  }
}
