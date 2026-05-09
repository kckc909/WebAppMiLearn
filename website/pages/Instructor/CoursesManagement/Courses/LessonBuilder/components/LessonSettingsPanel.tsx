
import React, { useState, useEffect } from 'react';
import { X, Settings, Layout as LayoutIcon, Trash2, BookOpen, PenTool, FileCheck } from 'lucide-react';
import { useLessonBuilder } from '../../../../../../contexts/LessonBuilderContext';

interface LessonSettingsPanelProps {
    lessonId: string;
    isOpen: boolean;
    onClose: () => void;
    onDelete?: () => void;
}

export const LessonSettingsPanel: React.FC<LessonSettingsPanelProps> = ({
    lessonId,
    isOpen,
    onClose,
    onDelete
}) => {
    // Get course data from context
    const {
        courseData,
        activeLessonContent,
        updateLesson,
        updateMetadata,
        updateLayout,
        markAsChanged
    } = useLessonBuilder();

    // Find the current lesson from courseData
    const allLessons = courseData?.sections?.flatMap(s => s.lessons) || [];
    const currentLesson = allLessons.find(l => l.id.toString() === lessonId);

    const lessonTitle = currentLesson?.title || '';
    const lessonDescription = currentLesson?.description || '';
    const lessonAllowPreview = currentLesson?.allow_preview || false;  // Changed from is_preview
    const lessonType = currentLesson?.lesson_type || 'THEORY'; // Get lesson type
    const lessonVersion = activeLessonContent ? {
        id: activeLessonContent.versionId,
        layout_type: activeLessonContent.layoutType,
        metadata: activeLessonContent.metadata || {}
    } : undefined;

    // Defensive: ensure metadata exists
    const initialMetadata = lessonVersion?.metadata || {};
    const [metadata, setMetadata] = useState(initialMetadata);
    const [title, setTitle] = useState(lessonTitle);
    const [description, setDescription] = useState(lessonDescription);
    const [allowPreview, setAllowPreview] = useState(lessonAllowPreview);  // Changed from isPreview
    const [selectedLessonType, setSelectedLessonType] = useState(lessonType); // Track lesson type
    const [layoutType, setLayoutType] = useState(lessonVersion?.layout_type || 'single');

    // Ref for title input to auto-focus
    const titleInputRef = React.useRef<HTMLInputElement>(null);

    // Reset when lessonVersion changes
    useEffect(() => {
        if (lessonVersion?.metadata) {
            setMetadata(lessonVersion.metadata);
        }
        // IMPORTANT: Sync layoutType with lessonVersion to prevent conflicts
        if (lessonVersion?.layout_type) {
            setLayoutType(lessonVersion.layout_type);
        }
    }, [lessonVersion?.id, lessonVersion?.layout_type]);

    useEffect(() => {
        setTitle(lessonTitle);
        // Auto-focus title input when lesson changes and title is empty
        if (!lessonTitle || lessonTitle.trim() === '') {
            setTimeout(() => {
                titleInputRef.current?.focus();
                titleInputRef.current?.select();
            }, 100);
        }
    }, [lessonTitle]);

    useEffect(() => {
        setDescription(lessonDescription);
    }, [lessonDescription]);

    // Sync allowPreview with lesson data
    useEffect(() => {
        setAllowPreview(lessonAllowPreview);
    }, [lessonAllowPreview]);

    // Sync lesson type with lesson data
    useEffect(() => {
        setSelectedLessonType(lessonType);
    }, [lessonType]);

    // Handler for title changes - update immediately
    const handleTitleChange = (newTitle: string) => {
        setTitle(newTitle);
        // Update context immediately
        updateLesson(lessonId, { title: newTitle }, true);
    };

    // Handler for description changes - update immediately
    const handleDescriptionChange = (newDescription: string) => {
        setDescription(newDescription);
        // Update context immediately
        updateLesson(lessonId, { description: newDescription }, true);
    };

    // REMOVED: AUTO-APPLY layout effect - causes conflicts with MenuSidebar layout changes
    // Layout should only be changed from MenuSidebar, not from LessonSettingsPanel

    // AUTO-APPLY: Update parent whenever metadata changes
    useEffect(() => {
        const timer = setTimeout(() => {
            updateMetadata(metadata);
            markAsChanged();
        }, 300);
        return () => clearTimeout(timer);
    }, [metadata]);

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-200">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <LayoutIcon size={18} className="text-slate-400" />
                        <h3 className="font-bold text-slate-800">Thông tin bài học</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 text-slate-400 hover:text-slate-600 rounded"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Lesson Title */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Tên bài học
                    </label>
                    <input
                        ref={titleInputRef}
                        type="text"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Nhập tên bài học..."
                    />
                </div>

                {/* Lesson Description */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Mô tả bài học
                    </label>
                    <textarea
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={description}
                        onChange={(e) => handleDescriptionChange(e.target.value)}
                        placeholder="Nhập mô tả bài học..."
                        rows={3}
                    />
                </div>

                {/* Lesson Type Selector */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Loại bài học
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                        {/* Theory */}
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedLessonType('THEORY');
                                updateLesson(lessonId, { lesson_type: 'THEORY' });
                            }}
                            className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                                selectedLessonType === 'THEORY'
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                        >
                            <BookOpen size={20} />
                            <span className="text-xs font-medium">Lý thuyết</span>
                        </button>

                        {/* Practice */}
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedLessonType('PRACTICE');
                                updateLesson(lessonId, { lesson_type: 'PRACTICE' });
                            }}
                            className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                                selectedLessonType === 'PRACTICE'
                                    ? 'border-green-500 bg-green-50 text-green-700'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                        >
                            <PenTool size={20} />
                            <span className="text-xs font-medium">Thực hành</span>
                        </button>

                        {/* Exam */}
                        <button
                            type="button"
                            onClick={() => {
                                setSelectedLessonType('EXAM');
                                updateLesson(lessonId, { lesson_type: 'EXAM' });
                            }}
                            className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                                selectedLessonType === 'EXAM'
                                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                        >
                            <FileCheck size={20} />
                            <span className="text-xs font-medium">Kiểm tra</span>
                        </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                        {selectedLessonType === 'THEORY' && 'Bài học lý thuyết với nội dung giảng dạy'}
                        {selectedLessonType === 'PRACTICE' && 'Bài tập thực hành code với test cases'}
                        {selectedLessonType === 'EXAM' && 'Bài kiểm tra với câu hỏi trắc nghiệm'}
                    </p>
                </div>

                {/* Layout Display */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Layout: {layoutType.charAt(0).toUpperCase() + layoutType.slice(1)}
                    </label>
                </div>

                {/* Preview Lesson */}
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="allow_preview"
                        checked={allowPreview}
                        onChange={(e) => {
                            const newValue = e.target.checked;
                            setAllowPreview(newValue);
                            // Update lesson - will call API directly without triggering auto-save
                            updateLesson(lessonId, { allow_preview: newValue });
                        }}
                        className="rounded"
                    />
                    <label htmlFor="allow_preview" className="text-sm text-slate-700">
                        Cho phép học thử
                    </label>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 space-y-2">
                {onDelete && (
                    <button
                        onClick={onDelete}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg font-medium hover:bg-red-100 transition-colors"
                    >
                        <Trash2 size={16} />
                        Xóa bài học
                    </button>
                )}
            </div>
        </div>
    );
};
