/**
 * File structure configuration
 * Entity-based folder structure for organized file storage
 * Structure: uploads/{entity}/{purpose}/{entity_id}/
 */
export const FILE_STRUCTURE = {
    // User-related files
    users: {
        avatars: 'users/avatars',
        verifications: 'users/verifications',
    },
    // Course-related files
    courses: {
        thumbnails: 'courses/thumbnails',
        previews: 'courses/previews',
        materials: 'courses/materials',
    },
    // Lesson-related files
    lessons: {
        videos: 'lessons/videos',
        audios: 'lessons/audios',
        blocks: 'lessons/blocks',
    },
    // Exam-related files
    exams: {
        attachments: 'exams/attachments',
        questions: 'exams/questions',
    },
    // Badge icons
    badges: {
        icons: 'badges/icons',
    },
    // Announcement attachments
    announcements: {
        attachments: 'announcements/attachments',
    },
    // System files
    system: {
        logos: 'system/logos',
        banners: 'system/banners',
        temp: 'system/temp',
    },
    // Others - for uncategorized files
    others: {
        files: 'others/files',
    },
};

/**
 * Allowed file extensions by category
 */
export const ALLOWED_EXTENSIONS = {
    videos: ['mp4', 'webm', 'avi', 'mov', 'mkv', 'flv', 'wmv', 'm4v'],
    images: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico'],
    documents: ['pdf', 'doc', 'docx', 'txt', 'rtf', 'odt', 'ppt', 'pptx'],
    excels: ['xls', 'xlsx', 'csv'],
    audios: ['mp3', 'wav', 'ogg', 'aac', 'm4a', 'flac'],
    archives: ['zip', 'rar', '7z', 'tar', 'gz']
};

export default FILE_STRUCTURE;
