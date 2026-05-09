export type ID = number;
export type DateTimeString = string;

export enum ClassExamsExamType {
    quiz = "quiz",
    written = "written",
    oral = "oral",
}

export interface Account {
    id: ID;
    full_name: string;
    username?: string | null;
    email: string;
    password_hash: string;
    avatar_url?: string | null;
    role?: number | null | string;
    status?: number | null;
    created_at?: DateTimeString | null;
    updated_at?: DateTimeString | null;
}

export type Certificate = {
    id: number;
    courseId?: number;
    courseTitle: string;
    instructor: string;
    instructorName?: string;
    category: string;
    completedAt?: string;
    issuedDate?: string;
    certificateCode: string;
    certificateUrl: string;
    verificationUrl: string;
    user_id: number;
    studentName?: string;
    studentId?: number;
};

export interface AdminLog {
    id: ID;
    admin_id: ID;
    action?: string | null;
    target_table?: string | null;
    target_id?: number | null;
    created_at?: DateTimeString | null;
}

export interface CourseEnrollment {
    id: ID;
    course_id: ID;
    student_id: ID;
    enrolled_at?: DateTimeString | null;
    progress?: number | null; // decimal
    certificate_url?: string | null;
    status?: number | null;
}

export enum CourseStatus {
    DRAFT = 'DRAFT',
    PENDING = 'PENDING',
    PUBLISHED = 'PUBLISHED',
    REJECTED = 'REJECTED',
    ARCHIVED = 'ARCHIVED'
}

export interface Course {
    id: ID;
    instructor_id: ID;
    category_id: number; // REQUIRED
    title: string;
    slug: string; // NEW - required
    short_description?: string | null;
    description?: string | null;
    level?: string | null;
    language?: string | null;
    price?: number | null;
    discount_price?: number | null;
    thumbnail_url?: string | null; // RENAMED from thumbnail
    status?: CourseStatus; // ENUM instead of number
    parent_course_id?: number | null; // NEW
    is_ai_generated?: boolean; // NEW
    ai_flagged?: boolean; // NEW
    review_notes?: string | null; // NEW
    allow_preview?: boolean; // NEW
    requirements?: any; // NEW - JSON
    what_you_will_learn?: any; // NEW - JSON
    created_at?: DateTimeString | null;
    updated_at?: DateTimeString | null; // NEW
}

export interface Notification {
    id: ID;
    user_id: ID;
    title?: string | null;
    message?: string | null;
    type?: number | null;
    is_read?: boolean | null;
    created_at?: DateTimeString | null;
}

export interface PaymentMethod {
    id: ID;
    method_name?: string | null;
    provider?: string | null;
    is_active?: boolean | null;
}

export interface Payout {
    id: ID;
    instructor_id: ID;
    amount?: number | null; // decimal
    status?: number | null;
    paid_at?: DateTimeString | null;
}

export interface Transaction {
    id: ID;
    user_id: ID;
    course_id?: number | null;
    amount?: number | null; // decimal
    method_id?: number | null;
    transaction_code?: string | null;
    status?: number | null;
    created_at?: DateTimeString | null;
}

export interface Instructor {
    id: number;
    name: string;
    avatar: string;
    title: string;
    bio: string;
    rating: number;
    reviews: number;
    students: number;
    courses: number;
}

export interface Review {
    id: number;
    author: string;
    avatar: string;
    rating: number;
    comment: string;
    date: string;
}

export interface CourseWithRelations extends Course {
    subtitle?: string;
    category?: string;
    instructor?: Instructor;
    rating?: number;
    reviewsCount?: number;
    level?: string; // 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'
    duration?: string;
    lectures?: number;
    whatYouWillLearn?: string[];
    curriculum?: {
        section: string;
        lectures: { title: string; duration: string }[];
    }[];
    reviews?: Review[];
    originalPrice?: number;
}

export interface Lesson {
    id: number;
    courseId: number;
    title: string;
    type: 'video' | 'reading' | 'quiz' | 'coding';
    content: string; // Markdown content for instructions
    starterCode?: string;
    hints?: string[];
}

export interface LessonComment {
    id: number;
    lessonId: number;
    author: string;
    avatar: string;
    comment: string;
    date: string;
    replies?: LessonComment[];
}
export interface LessonQA {
    id: number;
    lessonId: number;
    question: {
        author: string;
        avatar: string;
        text: string;
        date: string;
    };
    answer?: {
        author: string; // instructor
        avatar: string;
        text: string;
        date: string;
    };
}

export interface Lecture {
    id: number;
    title: string;
    duration: string;
    type: 'video' | 'reading' | 'quiz' | 'coding';
}

export type SidebarTab = 'content' | 'curriculum' | 'comments' | 'help';

export interface SidebarItem {
    id: SidebarTab;
    icon: string;
    label: string;
    notification?: number;
}

export interface EnrolledCourse extends CourseWithRelations {
    progress: number; // 0 to 100
    lastAccessed: string;
    completed: boolean;
    certificateUrl?: string;
}

export interface AuditLog extends AdminLog {
    user?: string;
    target?: string;
    timestamp?: string;
    details?: string;
    status?: string | number | null; // 'Success' | 'Failure' | 'Warning' | number
}

export interface AccountUI extends Account {
    lastLogin?: string;
    avatar?: string;
}


