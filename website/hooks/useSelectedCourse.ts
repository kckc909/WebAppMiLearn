import { useState, useEffect } from 'react';

const SELECTED_COURSE_KEY = 'instructor_selected_course_id';

export const useSelectedCourse = () => {
    const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

    // Load selected course ID from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(SELECTED_COURSE_KEY);
            if (saved) {
                setSelectedCourseId(parseInt(saved, 10));
            }
        } catch (error) {
            console.error('Failed to load selected course ID:', error);
        }
    }, []);

    // Set selected course ID and save to localStorage
    const selectCourse = (courseId: number) => {
        setSelectedCourseId(courseId);
        localStorage.setItem(SELECTED_COURSE_KEY, courseId.toString());
    };

    // Clear selected course ID
    const clearSelectedCourse = () => {
        setSelectedCourseId(null);
        localStorage.removeItem(SELECTED_COURSE_KEY);
    };

    return {
        selectedCourseId,
        selectCourse,
        clearSelectedCourse,
        hasSelectedCourse: selectedCourseId !== null
    };
};
