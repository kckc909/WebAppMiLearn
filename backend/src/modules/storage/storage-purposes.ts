/**
 * Storage entities - must match storage server's FILE_STRUCTURE
 * Entity-based folder structure: uploads/{entity}/{purpose}/{entity_id}/
 */
export const STORAGE_ENTITIES = {
  USERS: 'users',
  COURSES: 'courses',
  LESSONS: 'lessons',
  EXAMS: 'exams',
  BADGES: 'badges',
  ANNOUNCEMENTS: 'announcements',
  SYSTEM: 'system',
  OTHERS: 'others',
} as const;

/**
 * Storage purposes within each entity
 */
export const STORAGE_PURPOSES = {
  // User purposes
  USER_AVATAR: 'avatars',
  USER_VERIFICATION: 'verifications',

  // Course purposes
  COURSE_THUMBNAIL: 'thumbnails',
  COURSE_PREVIEW: 'previews',
  COURSE_MATERIAL: 'materials',

  // Lesson purposes
  LESSON_VIDEO: 'videos',
  LESSON_AUDIO: 'audios',
  LESSON_BLOCK: 'blocks',

  // Exam purposes
  EXAM_ATTACHMENT: 'attachments',
  EXAM_QUESTION: 'questions',

  // Badge purposes
  BADGE_ICON: 'icons',

  // Announcement purposes
  ANNOUNCEMENT_ATTACHMENT: 'attachments',

  // System purposes
  SYSTEM_LOGO: 'logos',
  SYSTEM_BANNER: 'banners',
  SYSTEM_TEMP: 'temp',

  // Others
  OTHER_FILE: 'files',
} as const;

export type StorageEntity = typeof STORAGE_ENTITIES[keyof typeof STORAGE_ENTITIES];
export type StoragePurpose = typeof STORAGE_PURPOSES[keyof typeof STORAGE_PURPOSES];

/**
 * Helper to validate if an entity is valid
 */
export function isValidEntity(entity: string): entity is StorageEntity {
  return Object.values(STORAGE_ENTITIES).includes(entity as StorageEntity);
}

/**
 * Helper to validate if a purpose is valid
 */
export function isValidPurpose(purpose: string): purpose is StoragePurpose {
  return Object.values(STORAGE_PURPOSES).includes(purpose as StoragePurpose);
}

/**
 * Get entity and purpose for specific use cases
 */
export const getStorageContext = {
  userAvatar: () => ({ entity: STORAGE_ENTITIES.USERS, purpose: STORAGE_PURPOSES.USER_AVATAR }),
  userVerification: () => ({ entity: STORAGE_ENTITIES.USERS, purpose: STORAGE_PURPOSES.USER_VERIFICATION }),
  courseThumbnail: () => ({ entity: STORAGE_ENTITIES.COURSES, purpose: STORAGE_PURPOSES.COURSE_THUMBNAIL }),
  coursePreview: () => ({ entity: STORAGE_ENTITIES.COURSES, purpose: STORAGE_PURPOSES.COURSE_PREVIEW }),
  courseMaterial: () => ({ entity: STORAGE_ENTITIES.COURSES, purpose: STORAGE_PURPOSES.COURSE_MATERIAL }),
  lessonVideo: () => ({ entity: STORAGE_ENTITIES.LESSONS, purpose: STORAGE_PURPOSES.LESSON_VIDEO }),
  lessonAudio: () => ({ entity: STORAGE_ENTITIES.LESSONS, purpose: STORAGE_PURPOSES.LESSON_AUDIO }),
  lessonBlock: () => ({ entity: STORAGE_ENTITIES.LESSONS, purpose: STORAGE_PURPOSES.LESSON_BLOCK }),
  examAttachment: () => ({ entity: STORAGE_ENTITIES.EXAMS, purpose: STORAGE_PURPOSES.EXAM_ATTACHMENT }),
  examQuestion: () => ({ entity: STORAGE_ENTITIES.EXAMS, purpose: STORAGE_PURPOSES.EXAM_QUESTION }),
  badgeIcon: () => ({ entity: STORAGE_ENTITIES.BADGES, purpose: STORAGE_PURPOSES.BADGE_ICON }),
  announcementAttachment: () => ({ entity: STORAGE_ENTITIES.ANNOUNCEMENTS, purpose: STORAGE_PURPOSES.ANNOUNCEMENT_ATTACHMENT }),
  systemLogo: () => ({ entity: STORAGE_ENTITIES.SYSTEM, purpose: STORAGE_PURPOSES.SYSTEM_LOGO }),
  systemBanner: () => ({ entity: STORAGE_ENTITIES.SYSTEM, purpose: STORAGE_PURPOSES.SYSTEM_BANNER }),
  systemTemp: () => ({ entity: STORAGE_ENTITIES.SYSTEM, purpose: STORAGE_PURPOSES.SYSTEM_TEMP }),
  other: () => ({ entity: STORAGE_ENTITIES.OTHERS, purpose: STORAGE_PURPOSES.OTHER_FILE }),
};
