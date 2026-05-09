/**
 * SECTION SETTINGS PANEL
 * Edit properties of selected section
 */

import React, { useState, useEffect } from 'react';
import { X, Settings, Hash, FileText, Trash2 } from 'lucide-react';
import { useLessonBuilder } from '../../../../../../contexts/LessonBuilderContext';

interface SectionSettingsPanelProps {
    sectionId: string;
    onClose: () => void;
    onDelete?: () => void; // Optional delete handler from parent
}

export const SectionSettingsPanel: React.FC<SectionSettingsPanelProps> = ({
    sectionId,
    onClose,
    onDelete
}) => {
    // Get course data from context
    const {
        courseData,
        updateSection
    } = useLessonBuilder();

    // Find the section from courseData
    const section = courseData?.sections?.find(s => s.id === sectionId);

    if (!section) {
        return (
            <div className="h-full flex items-center justify-center p-4">
                <p className="text-slate-500 text-sm">Section not found</p>
            </div>
        );
    }

    const [title, setTitle] = useState(section.title);

    // Update local state when section changes
    useEffect(() => {
        setTitle(section.title);
    }, [section.id, section.title]);

    // Debounced update to context
    useEffect(() => {
        const timer = setTimeout(() => {
            if (title !== section.title) {
                updateSection(sectionId, { title });
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [title, section.title, sectionId, updateSection]);

    const handleTitleChange = (newTitle: string) => {
        setTitle(newTitle);
    };

    const handleDelete = () => {
        // Always call parent's onDelete handler (which shows confirmation modal)
        if (onDelete) {
            onDelete();
        }
    };

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-200">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <Settings size={18} className="text-slate-400" />
                        <h3 className="font-bold text-slate-800">Cài đặt chương</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 text-slate-400 hover:text-slate-600 rounded"
                    >
                        <X size={18} />
                    </button>
                </div>
                <p className="text-xs text-slate-500">
                    ID: {section.id}
                </p>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Section Title */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Tên chương
                    </label>
                    <input
                        type="text"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                    />
                </div>

                {/* Section Info */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded border border-slate-200">
                        <FileText size={16} className="text-slate-400" />
                        <div className="flex-1">
                            <span className="text-xs text-slate-500">Tổng số bài học</span>
                            <p className="text-sm font-bold text-slate-700">{section.lessons.length}</p>
                        </div>
                    </div>
                </div>

                {/* Lessons in Section */}
                <div>
                    <h4 className="text-sm font-bold text-slate-700 mb-3">Các bài học trong chương này</h4>
                    <div className="space-y-2">
                        {section.lessons.length > 0 ? (
                            section.lessons.map((lesson, index) => (
                                <div
                                    key={lesson.id}
                                    className="px-3 py-2 bg-white border border-slate-200 rounded flex items-center gap-2"
                                >
                                    <span className="text-xs font-mono text-slate-400">#{index + 1}</span>
                                    <span className="text-sm text-slate-700 truncate">{lesson.title}</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-slate-400 italic">Chưa có bài học nào.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 space-y-2">
                {onDelete && (
                    <button
                        onClick={handleDelete}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 rounded-lg font-medium transition-all"
                    >
                        <Trash2 size={16} />
                        Xóa chương
                    </button>
                )}
            </div>
        </div>
    );
};
