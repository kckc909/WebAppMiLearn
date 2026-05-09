/**
 * API Index - Centralized exports for all API modules
 */

export { authApi } from './auth.api';
export { coursesApi } from './courses.api';
export { lessonsApi } from './lessons.api';
export { accountsApi } from './accounts.api';
export { sectionsApi } from './sections.api';
export { materialsApi } from './materials.api';
export { analyticsApi } from './analytics.api';
export { attendanceApi } from './attendance.api';
export { assignmentsApi } from './assignments.api';
export { enrollmentsApi } from './enrollments.api';
export { transactionsApi } from './transactions.api';
export { notificationsApi } from './notifications.api';
export { certificatesApi } from './certificates.api';
export { reviewsApi } from './reviews.api';
export { verificationsApi } from './verifications.api';
export { instructorsApi } from './instructors.api';
export { adminApi } from './admin.api';
export { gamificationApi } from './gamification.api';
export { aiChatApi } from './ai-chat.api';

// Re-export types
export type { ApiResponse } from './auth.api';
