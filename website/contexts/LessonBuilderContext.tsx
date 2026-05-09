/**
 * LessonBuilder Context
 * Provides centralized state management for LessonBuilder
 * Wraps useCourseDataManager hook and makes it available to all child components
 * Also manages UI state like selected lesson/section
 */

import React, { createContext, useContext, ReactNode, useState } from 'react';
import { useCourseDataManager } from '../hooks/useCourseDataManager';

// Define the context type based on useCourseDataManager return type + UI state
type LessonBuilderContextType = ReturnType<typeof useCourseDataManager> & {
    selectedSectionId: string | null;
    setSelectedSectionId: (id: string | null) => void;
    selectedLessonId: string | null;
    setSelectedLessonId: (id: string | null) => void;
};

// Create context with undefined default (will be provided by Provider)
const LessonBuilderContext = createContext<LessonBuilderContextType | undefined>(undefined);

// Provider Props
interface LessonBuilderProviderProps {
    courseId: number;
    children: ReactNode;
}

/**
 * Provider component that wraps useCourseDataManager and UI state
 * Usage: Wrap your LessonBuilder with this provider
 */
export const LessonBuilderProvider: React.FC<LessonBuilderProviderProps> = ({ courseId, children }) => {
    const courseDataManager = useCourseDataManager(courseId);
    
    // UI state for selected section/lesson
    const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
    const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

    const contextValue = {
        ...courseDataManager,
        selectedSectionId,
        setSelectedSectionId,
        selectedLessonId,
        setSelectedLessonId
    };

    return (
        <LessonBuilderContext.Provider value={contextValue}>
            {children}
        </LessonBuilderContext.Provider>
    );
};

/**
 * Custom hook to access LessonBuilder context
 * Usage: const { courseData, updateLesson, selectedSectionId, ... } = useLessonBuilder();
 * 
 * @throws Error if used outside of LessonBuilderProvider
 */
export const useLessonBuilder = (): LessonBuilderContextType => {
    const context = useContext(LessonBuilderContext);
    
    if (context === undefined) {
        throw new Error('useLessonBuilder must be used within a LessonBuilderProvider');
    }
    
    return context;
};

/**
 * Optional: Hook to safely access LessonBuilder context (returns null if not in provider)
 * Usage: const lessonBuilder = useLessonBuilderOptional();
 */
export const useLessonBuilderOptional = (): LessonBuilderContextType | null => {
    const context = useContext(LessonBuilderContext);
    return context || null;
};
