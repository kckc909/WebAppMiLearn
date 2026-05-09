import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Play, Lock, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Lesson {
    id: number;
    title: string;
    allow_preview: boolean;
    lesson_type?: string;
    duration?: number;
}

interface Section {
    id: number;
    title: string;
    lessons?: Lesson[];
    course_lessons?: Lesson[];
}

interface CourseCurriculumProps {
    sections: Section[];
    courseId: number;
    isEnrolled?: boolean;
    currentLessonId?: number;
    onLessonClick?: (lessonId: number) => void;
}

export const CourseCurriculum: React.FC<CourseCurriculumProps> = ({
    sections,
    courseId,
    isEnrolled = false,
    currentLessonId,
    onLessonClick
}) => {
    const navigate = useNavigate();
    // Mặc định thu lại tất cả sections
    const [expandedSections, setExpandedSections] = useState<number[]>([]);

    const toggleSection = (sectionId: number) => {
        setExpandedSections(prev =>
            prev.includes(sectionId)
                ? prev.filter(id => id !== sectionId)
                : [...prev, sectionId]
        );
    };

    const handleLessonClick = (lesson: Lesson) => {
        // Nếu có custom handler, dùng nó
        if (onLessonClick) {
            onLessonClick(lesson.id);
            return;
        }

        // Kiểm tra quyền truy cập
        const canAccess = isEnrolled || lesson.allow_preview;
        
        if (canAccess) {
            navigate(`/courses/${courseId}/lesson/${lesson.id}`);
        }
    };

    const getLessonIcon = (lesson: Lesson) => {
        const canAccess = isEnrolled || lesson.allow_preview;
        
        if (!canAccess) {
            return <Lock className="w-4 h-4 text-slate-400" />;
        }
        
        if (lesson.lesson_type === 'EXAM') {
            return <FileText className="w-4 h-4 text-blue-500" />;
        }
        
        return <Play className="w-4 h-4 text-slate-400" />;
    };

    const formatDuration = (seconds?: number) => {
        if (!seconds) return '';
        const minutes = Math.floor(seconds / 60);
        return `${minutes} phút`;
    };

    return (
        <div className="space-y-2">
            {sections.map((section) => {
                const sectionLessons = section.lessons || section.course_lessons || [];
                
                return (
                    <div key={section.id} className="border border-slate-200 rounded-lg overflow-hidden">
                        <button
                            onClick={() => toggleSection(section.id)}
                            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                {expandedSections.includes(section.id) ? (
                                    <ChevronDown className="w-5 h-5 text-slate-500" />
                                ) : (
                                    <ChevronRight className="w-5 h-5 text-slate-500" />
                                )}
                                <span className="font-medium text-slate-900">{section.title}</span>
                            </div>
                            <span className="text-sm text-slate-500">
                                {sectionLessons.length} bài học
                            </span>
                        </button>

                        {expandedSections.includes(section.id) && sectionLessons.length > 0 && (
                            <div className="divide-y divide-slate-100">
                                {sectionLessons.map((lesson) => {
                                    const canAccess = isEnrolled || lesson.allow_preview;
                                    const isActive = currentLessonId === lesson.id;

                                    return (
                                        <button
                                            key={lesson.id}
                                            onClick={() => handleLessonClick(lesson)}
                                            disabled={!canAccess}
                                            className={`w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left ${
                                                isActive ? 'bg-blue-50 border-l-4 border-l-primary' : ''
                                            } ${!canAccess ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                                        >
                                            <div className="flex items-center gap-3 flex-1">
                                                {getLessonIcon(lesson)}
                                                <div className="flex-1">
                                                    <span className={`text-sm ${isActive ? 'text-primary font-medium' : 'text-slate-700'}`}>
                                                        {lesson.title}
                                                    </span>
                                                    {lesson.allow_preview && !isEnrolled && (
                                                        <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                                                            Học thử
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            {lesson.duration && (
                                                <span className="text-xs text-slate-500">
                                                    {formatDuration(lesson.duration)}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};
