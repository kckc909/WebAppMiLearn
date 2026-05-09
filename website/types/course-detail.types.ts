/**
 * Default instructor data structure
 */
export const DEFAULT_INSTRUCTOR = {
    id: 0,
    full_name: 'Chưa có thông tin',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
    title: '',
    bio: '',
    total_students: 0,
    total_courses: 0,
    rating: 0
};

/**
 * Instructor data structure
 */
export interface Instructor {
    id: number;
    full_name: string;
    avatar_url: string;
    title: string;
    bio: string;
    total_students: number;
    total_courses: number;
    rating: number;
}

// Types
export interface Course {
    id: number;
    title: string;
    short_description?: string;
    description: string;
    category_id: number;
    level: string;
    language: string;
    price: number;
    discount_price?: number;
    thumbnail_url?: string;
    what_you_will_learn: string[];
    requirements: string[];
    status: string;
    instructor_id: number;
    created_at: string;
    updated_at: string;

    sections: any;
    thumbnail: any;
    total_students: any;
    total_lessons: any;
    total_duration: any
    rating: any
    reviews: any
}


// export interface Course {
//   id: number;
//   title: string;
//   short_description?: string;
//   description: string;
//   thumbnail: string;
//   price: number;
//   discount_price: number;
//   level: number;
//   language: string;
//   rating: number;
//   total_students: number;
//   total_lessons: number;
//   total_duration: number;
//   last_updated: string;
//   instructor: Instructor;
//   sections: any[];
//   reviews: any[];
//   what_you_will_learn: string[];
//   requirements: string[];
// }

/**
 * Tab type for Course Detail page
 */
export type TabType = 'overview' | 'curriculum' | 'students' | 'reviews' | 'revenue';

/**
 * Course state interface for Course Detail page (instructor view)
 */
export interface CourseState {
    id?: number;
    title: string;
    short_description?: string;
    description: string;
    category_id: number | null;
    level: string;
    language?: string;
    price: number;
    discount_price?: number;
    thumbnail_url: string;
    what_you_will_learn: string[];
    requirements: string[];
    status?: string;
    rejection_reason?: string;
    instructor_id?: number;
    total_students?: number;
    average_rating?: number;
    allow_preview?: boolean;
}

/**
 * Lesson interface
 */
export interface Lesson {
    id: number;
    section_id: number;
    title: string;
    description?: string;
    order_index: number;
    duration?: number;
    lesson_type: string;
    allow_preview: boolean;  // Changed from is_preview to match database schema
    layout_preset?: string;
    blocks?: any[];
    created_at?: string;
    updated_at?: string;
}

/**
 * Section interface
 */
export interface Section {
    id: number;
    course_id: number;
    title: string;
    description?: string;
    order_index: number;
    lessons: Lesson[];
    created_at?: string;
    updated_at?: string;
}

/**
 * Enrollment interface
 */
export interface Enrollment {
    id: number;
    student_id: number;
    course_id: number;
    enrolled_at: string;
    student: {
        id: number;
        full_name: string;
        email: string;
    };
}

/**
 * Review interface
 */
export interface Review {
    id: number;
    course_id: number;
    student_id: number;
    rating: number;
    comment?: string;
    created_at: string;
    student: {
        id: number;
        full_name: string;
        email: string;
    };
}

/**
 * Revenue interface
 */
export interface Revenue {
    id: number;
    course_id: number;
    student_id: number;
    amount: number;
    transaction_date: string;
    student: {
        id: number;
        full_name: string;
        email: string;
    };
}
