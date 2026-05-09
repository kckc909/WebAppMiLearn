import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { StorageService, UploadedFile } from '../storage/storage.service.js';
import { STORAGE_ENTITIES, STORAGE_PURPOSES, getStorageContext } from '../storage/storage-purposes.js';

@Injectable()
export class UploadService {
  private readonly logger = new Logger(UploadService.name);

  constructor(private readonly storageService: StorageService) {}

  /**
   * Validate file type
   */
  private validateFileType(file: Express.Multer.File, allowedTypes: string[]): void {
    if (!allowedTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`
      );
    }
  }

  /**
   * Validate file size
   */
  private validateFileSize(file: Express.Multer.File, maxSizeMB: number): void {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      throw new BadRequestException(
        `File too large. Maximum size: ${maxSizeMB}MB`
      );
    }
  }

  /**
   * Upload image with specific entity, purpose, and entityId
   */
  async uploadImage(file: Express.Multer.File, entity: string = STORAGE_ENTITIES.OTHERS, purpose: string = STORAGE_PURPOSES.OTHER_FILE, entityId?: number): Promise<UploadedFile> {
    this.validateFileType(file, [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
    ]);
    this.validateFileSize(file, 10); // 10MB max for images

    return await this.storageService.uploadFile(file, entity, purpose, entityId);
  }

  /**
   * Upload video with specific entity, purpose, and entityId
   */
  async uploadVideo(file: Express.Multer.File, entity: string = STORAGE_ENTITIES.OTHERS, purpose: string = STORAGE_PURPOSES.OTHER_FILE, entityId?: number): Promise<UploadedFile> {
    this.validateFileType(file, [
      'video/mp4',
      'video/webm',
      'video/avi',
      'video/quicktime',
      'video/x-matroska',
    ]);
    this.validateFileSize(file, 100); // 100MB max for videos

    return await this.storageService.uploadFile(file, entity, purpose, entityId);
  }

  /**
   * Upload document with specific entity, purpose, and entityId
   */
  async uploadDocument(file: Express.Multer.File, entity: string = STORAGE_ENTITIES.OTHERS, purpose: string = STORAGE_PURPOSES.OTHER_FILE, entityId?: number): Promise<UploadedFile> {
    this.validateFileType(file, [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain',
    ]);
    this.validateFileSize(file, 20); // 20MB max for documents

    return await this.storageService.uploadFile(file, entity, purpose, entityId);
  }

  /**
   * Upload avatar (always goes to users/avatars with user_id)
   */
  async uploadAvatar(file: Express.Multer.File, userId: number): Promise<UploadedFile> {
    this.validateFileType(file, [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
    ]);
    this.validateFileSize(file, 5); // 5MB max for avatars

    const context = getStorageContext.userAvatar();
    return await this.storageService.uploadFile(file, context.entity, context.purpose, userId);
  }

  /**
   * Upload course thumbnail (goes to courses/thumbnails with course_id)
   */
  async uploadCourseThumbnail(file: Express.Multer.File, courseId: number): Promise<UploadedFile> {
    this.validateFileType(file, [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
    ]);
    this.validateFileSize(file, 5); // 5MB max for thumbnails

    const context = getStorageContext.courseThumbnail();
    return await this.storageService.uploadFile(file, context.entity, context.purpose, courseId);
  }

  /**
   * Upload lesson video (goes to lessons/videos with lesson_id)
   */
  async uploadLessonVideo(file: Express.Multer.File, lessonId: number): Promise<UploadedFile> {
    this.validateFileType(file, [
      'video/mp4',
      'video/webm',
    ]);
    this.validateFileSize(file, 500); // 500MB max for lesson videos

    const context = getStorageContext.lessonVideo();
    return await this.storageService.uploadFile(file, context.entity, context.purpose, lessonId);
  }

  /**
   * Update file - Safe method that uploads new file before deleting old one
   * @param file - New file to upload
   * @param oldFileUrl - URL of old file to delete (optional)
   * @param entity - Entity type
   * @param purpose - Purpose within entity
   * @param entityId - Entity ID for subdirectory
   */
  async updateFile(
    file: Express.Multer.File,
    oldFileUrl: string | null | undefined,
    entity: string = STORAGE_ENTITIES.OTHERS,
    purpose: string = STORAGE_PURPOSES.OTHER_FILE,
    entityId?: number
  ): Promise<UploadedFile> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    // Validate file size
    this.validateFileSize(file, 100); // 100MB max

    // Use storage service's safe update method
    return await this.storageService.updateFile(file, oldFileUrl, entity, purpose, entityId);
  }

  /**
   * Update image - Safe method with image-specific validation
   */
  async updateImage(
    file: Express.Multer.File,
    oldFileUrl: string | null | undefined,
    entity: string = STORAGE_ENTITIES.OTHERS,
    purpose: string = STORAGE_PURPOSES.OTHER_FILE,
    entityId?: number
  ): Promise<UploadedFile> {
    this.validateFileType(file, [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
    ]);
    this.validateFileSize(file, 10); // 10MB max for images

    return await this.storageService.updateFile(file, oldFileUrl, entity, purpose, entityId);
  }

  /**
   * Update video - Safe method with video-specific validation
   */
  async updateVideo(
    file: Express.Multer.File,
    oldFileUrl: string | null | undefined,
    entity: string = STORAGE_ENTITIES.OTHERS,
    purpose: string = STORAGE_PURPOSES.OTHER_FILE,
    entityId?: number
  ): Promise<UploadedFile> {
    this.validateFileType(file, [
      'video/mp4',
      'video/webm',
      'video/avi',
      'video/quicktime',
      'video/x-matroska',
    ]);
    this.validateFileSize(file, 100); // 100MB max for videos

    return await this.storageService.updateFile(file, oldFileUrl, entity, purpose, entityId);
  }

  /**
   * Update avatar - Safe method for user avatars
   */
  async updateAvatar(
    file: Express.Multer.File,
    oldAvatarUrl: string | null | undefined,
    userId: number
  ): Promise<UploadedFile> {
    this.validateFileType(file, [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
    ]);
    this.validateFileSize(file, 5); // 5MB max for avatars

    const context = getStorageContext.userAvatar();
    return await this.storageService.updateFile(file, oldAvatarUrl, context.entity, context.purpose, userId);
  }

  /**
   * Update course thumbnail - Safe method for course thumbnails
   */
  async updateCourseThumbnail(
    file: Express.Multer.File,
    oldThumbnailUrl: string | null | undefined,
    courseId: number
  ): Promise<UploadedFile> {
    this.validateFileType(file, [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
    ]);
    this.validateFileSize(file, 5); // 5MB max for thumbnails

    const context = getStorageContext.courseThumbnail();
    return await this.storageService.updateFile(file, oldThumbnailUrl, context.entity, context.purpose, courseId);
  }

  /**
   * Update lesson video - Safe method for lesson videos
   */
  async updateLessonVideo(
    file: Express.Multer.File,
    oldVideoUrl: string | null | undefined,
    lessonId: number
  ): Promise<UploadedFile> {
    this.validateFileType(file, [
      'video/mp4',
      'video/webm',
    ]);
    this.validateFileSize(file, 500); // 500MB max for lesson videos

    const context = getStorageContext.lessonVideo();
    return await this.storageService.updateFile(file, oldVideoUrl, context.entity, context.purpose, lessonId);
  }

  /**
   * Upload any file (with validation) with specific entity, purpose, and entityId
   */
  async uploadFile(file: Express.Multer.File, entity: string = STORAGE_ENTITIES.OTHERS, purpose: string = STORAGE_PURPOSES.OTHER_FILE, entityId?: number): Promise<UploadedFile> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    this.validateFileSize(file, 100); // 100MB max

    return await this.storageService.uploadFile(file, entity, purpose, entityId);
  }

  /**
   * Upload multiple files with specific entity, purpose, and entityId
   */
  async uploadMultipleFiles(files: Express.Multer.File[], entity: string = STORAGE_ENTITIES.OTHERS, purpose: string = STORAGE_PURPOSES.OTHER_FILE, entityId?: number): Promise<UploadedFile[]> {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files provided');
    }

    // Validate all files
    files.forEach((file) => {
      this.validateFileSize(file, 100);
    });

    return await this.storageService.uploadMultipleFiles(files, entity, purpose, entityId);
  }

  /**
   * Delete file
   */
  async deleteFile(fileUrl: string): Promise<void> {
    if (!fileUrl) {
      throw new BadRequestException('File URL is required');
    }

    await this.storageService.deleteFile(fileUrl);
  }

  /**
   * Delete multiple files
   */
  async deleteMultipleFiles(fileUrls: string[]): Promise<void> {
    if (!fileUrls || fileUrls.length === 0) {
      return;
    }

    await this.storageService.deleteMultipleFiles(fileUrls);
  }

  /**
   * Get storage info
   */
  async getStorageInfo() {
    return await this.storageService.getStorageInfo();
  }

  /**
   * List files
   */
  async listFiles(type?: string) {
    return await this.storageService.listFiles(type);
  }

  /**
   * Upload image from base64 string
   */
  async uploadImageFromBase64(base64String: string, entity: string = STORAGE_ENTITIES.OTHERS, purpose: string = STORAGE_PURPOSES.OTHER_FILE, entityId?: number): Promise<UploadedFile> {
    // Extract the base64 data (remove data:image/xxx;base64, prefix)
    const matches = base64String.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
    if (!matches) {
      throw new BadRequestException('Invalid base64 string format');
    }

    const mimeType = matches[1];
    const base64Data = matches[2];

    // Validate mime type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(mimeType)) {
      throw new BadRequestException(`Invalid image type. Allowed types: ${allowedTypes.join(', ')}`);
    }

    // Convert base64 to buffer
    const buffer = Buffer.from(base64Data, 'base64');

    // Validate size (10MB max)
    const maxSizeBytes = 10 * 1024 * 1024;
    if (buffer.length > maxSizeBytes) {
      throw new BadRequestException('Image too large. Maximum size: 10MB');
    }

    // Create a mock file object
    const file: Express.Multer.File = {
      fieldname: 'file',
      originalname: `image_${Date.now()}.${mimeType.split('/')[1]}`,
      encoding: '7bit',
      mimetype: mimeType,
      size: buffer.length,
      buffer: buffer,
      stream: null as any,
      destination: '',
      filename: '',
      path: ''
    };

    return await this.storageService.uploadFile(file, entity, purpose, entityId);
  }
}
