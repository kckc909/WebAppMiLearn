import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { LessonBuilderProvider, useLessonBuilder } from '../../../../../contexts/LessonBuilderContext';
import { DndContext, DragEndEvent, DragStartEvent, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import toast from 'react-hot-toast';
import { ChevronLeft, Save, Clock, Eye, Send, AlertCircle, CheckCircle2, Loader2, BookOpen, X } from 'lucide-react';
import type { LessonBlock } from '../../../../../types/course-data.types';
import { getLayoutFromType } from '../../../../../utils/lesson-builder';

// Subcomponents
import { SlotBasedCanvas } from './components/SlotBasedCanvas';
import { MenuSidebar } from './components/MenuSidebar';
import { PropertyPanel } from './components/PropertyPanel';
import { ConfirmationModal } from '@/components/modals/ConfirmationModal';
import { LessonSettingsPanel } from './components/LessonSettingsPanel';
import { SectionSettingsPanel } from './components/SectionSettingsPanel';

/**
 * Inner component that uses the context
 * This is where all the logic lives
 */
function LessonBuilderContent() {
    const { courseId, lessonId } = useParams<{ courseId: string; lessonId?: string }>();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const action = searchParams.get('action');
    const sectionIdParam = searchParams.get('sectionId');
    const focusSection = searchParams.get('focusSection');
    const focusLesson = searchParams.get('focusLesson');

    // Use context
    const {
        courseData,
        activeLessonContent,
        isLoading,
        isSaving: contextIsSaving,
        error,
        hasChanges,
        selectedLessonId,
        selectedSectionId,
        selectLesson,
        updateLesson,
        deleteLesson,
        updateLayout,
        updateMetadata,
        updateBlock,
        deleteBlock,
        addBlock,
        moveBlock,
        markAsChanged,
        handleManualSave,
        submitCourseForReview,
        withdrawSubmission,
        deleteSection,
        setSelectedLessonId,
        setSelectedSectionId
    } = useLessonBuilder();

    const [selectedBlockId, setSelectedBlockId] = useState<number | null>(null);
    const [isLessonSettingsOpen, setIsLessonSettingsOpen] = useState(false);
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const [activeDragBlock, setActiveDragBlock] = useState<LessonBlock | null>(null);

    // Check if course is editable (only DRAFT or REJECTED can be edited)
    const isEditable = courseData?.courseInfo?.status === 'DRAFT' || courseData?.courseInfo?.status === 'REJECTED';

    // Track which lessons have been loaded to prevent unnecessary refreshes
    const loadedLessonsRef = useRef<Set<string>>(new Set());

    const [confirmModal, setConfirmModal] = useState<{
        isOpen: boolean;
        title: string;
        message: string;
        onConfirm: () => void;
    }>({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => { }
    });

    const getDefaultTemplates = () => ({
        'basic-video': {
            title: 'Video Lesson',
            layout: 'single',
            content: { main: [{ type: 'video' }, { type: 'text' }] }
        },
        'quiz-practice': {
            title: 'Quiz + Practice',
            layout: 'split',
            content: { left: [{ type: 'text' }], right: [{ type: 'quiz' }, { type: 'practice' }] }
        }
    });

    const [templates, setTemplates] = useState<Record<string, any>>(() => {
        try {
            const saved = localStorage.getItem(`lesson-templates-${courseId}`);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch {
        }
        return getDefaultTemplates();
    });

    useEffect(() => {
        if (courseId) {
            localStorage.setItem(`lesson-templates-${courseId}`, JSON.stringify(templates));
        }
    }, [templates, courseId]);

    useEffect(() => {
        if (courseData && courseData.sections.length > 0) {
            console.log('[LessonBuilder] Course data loaded:', courseData.sections.length, 'sections');
        }
    }, [courseData?.sections?.length, courseData?.courseInfo?.title, courseId]);

    useEffect(() => {
        if (!courseData) {
            return;
        }

        if (isLoading) {
            return;
        }

        if (lessonId && courseData?.activeLessonId !== lessonId) {
            console.log('[LessonBuilder] Selecting lesson:', lessonId);
            selectLesson(lessonId).then(() => {
                loadedLessonsRef.current.add(lessonId);
                setIsLessonSettingsOpen(true);
                setSelectedSectionId(null);
                setSelectedBlockId(null);
            }).catch(err => {
                console.error('[LessonBuilder] Failed to select lesson:', err);
            });
        }

        // lesson is selected but no content is loaded AND we haven't loaded it before
        if (lessonId && courseData?.activeLessonId === lessonId && !activeLessonContent && !loadedLessonsRef.current.has(lessonId)) {
            console.log('[LessonBuilder] Lesson selected but no content loaded, forcing refresh...');
            selectLesson(lessonId, true).then(() => {
                console.log('[LessonBuilder] Lesson content refreshed successfully');
                loadedLessonsRef.current.add(lessonId);
                // Auto-open lesson settings when content is loaded
                setIsLessonSettingsOpen(true);
                setSelectedSectionId(null);
                setSelectedBlockId(null);
            }).catch(err => {
                console.error('[LessonBuilder] Failed to refresh lesson content:', err);
            });
        }

        // Mark lesson as loaded when content appears
        if (lessonId && activeLessonContent) {
            loadedLessonsRef.current.add(lessonId);
        }
    }, [lessonId, isLoading, courseData?.activeLessonId, activeLessonContent]);

    // Auto-open lesson settings when lesson content is loaded
    useEffect(() => {
        if (courseData?.activeLessonId && activeLessonContent) {
            // Only auto-open if no block is selected and no section is selected
            if (!selectedBlockId && !selectedSectionId && !isLessonSettingsOpen) {
                setIsLessonSettingsOpen(true);
                console.log('[LessonBuilder] Auto-opened lesson settings for lesson:', courseData.activeLessonId);
            }
        }
    }, [activeLessonContent, courseData?.activeLessonId, selectedBlockId, selectedSectionId, isLessonSettingsOpen]);

    const focusToastShownRef = useRef<string | null>(null);

    useEffect(() => {
        if (focusSection && focusToastShownRef.current !== focusSection) {
            setSelectedSectionId(focusSection);
            setSelectedLessonId(null);
            setIsLessonSettingsOpen(false);
            setSelectedBlockId(null);
            // Only show toast if it's actually a new section (check if action indicates creation)
            const action = searchParams.get('action');
            if (action === 'create-section') {
                toast.success(`Đã tạo section mới`);
            }
            focusToastShownRef.current = focusSection;
        }

        if (focusLesson && focusToastShownRef.current !== focusLesson) {
            setSelectedLessonId(focusLesson);
            setSelectedSectionId(null);
            setSelectedBlockId(null);
            setIsLessonSettingsOpen(true);
            // Only show toast if it's actually a new lesson (check if action indicates creation)
            const action = searchParams.get('action');
            if (action === 'create-lesson') {
                toast.success(`Đã tạo bài học mới`);
            }
            focusToastShownRef.current = focusLesson;
        }
    }, [focusSection, focusLesson]);

    // Listen for section selection events from MenuSidebar
    useEffect(() => {
        const handleSelectSection = (event: CustomEvent) => {
            const { sectionId } = event.detail;
            setSelectedSectionId(sectionId);
            setSelectedBlockId(null);
            setIsLessonSettingsOpen(false);
        };

        window.addEventListener('selectSection', handleSelectSection as EventListener);
        return () => {
            window.removeEventListener('selectSection', handleSelectSection as EventListener);
        };
    }, []);

    // Keyboard Delete Handler
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isPreviewMode || !selectedBlockId) return;

            // IMPORTANT: Ignore if user is typing in an input, textarea, or contenteditable
            const activeElement = document.activeElement;
            const isEditing =
                activeElement?.tagName === 'INPUT' ||
                activeElement?.tagName === 'TEXTAREA' ||
                activeElement?.getAttribute('contenteditable') === 'true' ||
                activeElement?.closest('[contenteditable="true"]');

            if (isEditing) return;

            if (e.key === 'Delete' || e.key === 'Backspace') {
                // Prevent backspace from navigating back
                e.preventDefault();

                // Show confirmation modal
                setConfirmModal({
                    isOpen: true,
                    title: 'Xóa Block',
                    message: 'Bạn có chắc muốn xóa block này? Thao tác này không thể hoàn tác.',
                    onConfirm: () => handleBlockDelete(selectedBlockId)
                });
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedBlockId, isPreviewMode]);

    // Hide sidebar when LessonBuilder is active
    useEffect(() => {
        // Hide the menu sidebar by adding a class to body
        document.body.classList.add('lesson-builder-active');

        // Add CSS to hide sidebar
        const style = document.createElement('style');
        style.id = 'lesson-builder-style';
        style.textContent = `
            body.lesson-builder-active .instructor-sidebar {
                display: none !important;
            }
            body.lesson-builder-active .instructor-main-content {
                margin-left: 0 !important;
            }
        `;
        document.head.appendChild(style);

        // Cleanup on unmount
        return () => {
            document.body.classList.remove('lesson-builder-active');
            const styleEl = document.getElementById('lesson-builder-style');
            if (styleEl) styleEl.remove();
        };
    }, []);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 }
        })
    );

    const handleSubmitForReview = async () => {
        // Show confirmation modal
        setConfirmModal({
            isOpen: true,
            title: 'Gửi duyệt khóa học',
            message: 'Gửi khóa học này để admin duyệt? Bạn sẽ không thể chỉnh sửa cho đến khi được duyệt hoặc từ chối.',
            onConfirm: handleConfirmSubmit
        });
    };

    const handleConfirmSubmit = async () => {
        try {
            await submitCourseForReview();
            toast.success('Đã gửi khóa học để duyệt!');

            // Optionally redirect to course detail or courses list
            // navigate(`/instructor/courses/${courseId}`);
        } catch (err: any) {
            console.error('Submit error:', err);
            toast.error(err.message || 'Gửi duyệt thất bại. Vui lòng thử lại.');
        }
    };

    const handleWithdrawSubmission = async () => {
        // Show confirmation modal
        setConfirmModal({
            isOpen: true,
            title: 'Hủy duyệt khóa học',
            message: 'Bạn có chắc muốn hủy gửi duyệt? Khóa học sẽ chuyển về trạng thái nháp và bạn có thể chỉnh sửa lại.',
            onConfirm: handleConfirmWithdraw
        });
    };

    const handleConfirmWithdraw = async () => {
        try {
            await withdrawSubmission();
            toast.success('Đã hủy gửi duyệt. Khóa học chuyển về trạng thái nháp.');
        } catch (err: any) {
            console.error('Withdraw error:', err);
            toast.error(err.message || 'Hủy duyệt thất bại. Vui lòng thử lại.');
        }
    };

    const handleBack = () => {
        const courseUrl = `/instructor/courses/${courseId}`;
        // Check unified hook's dirty state (now includes all changes)
        if (hasChanges) {
            setConfirmModal({
                isOpen: true,
                title: 'Thay đổi chưa lưu',
                message: 'Bạn có thay đổi chưa lưu. Bạn có chắc muốn rời đi?',
                onConfirm: () => navigate(courseUrl)
            });
            return;
        }
        navigate(courseUrl);
    };

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;

        // Check if dragging from sidebar (new block) or existing block
        if (active.data.current?.fromSidebar) {
            setActiveDragBlock({
                id: 0,
                type: active.data.current.type,
                lesson_version_id: activeLessonContent?.versionId || 0,
                slot_id: '',
                order_index: 0,
                content: {},
                settings: {},
                created_at: new Date(),
                updated_at: new Date()
            } as LessonBlock);
        } else {
            // Find the block being dragged
            const block = activeLessonContent?.blocks.find((b: LessonBlock) => b.id === active.id);
            if (block) {
                setActiveDragBlock(block);
            }
        }
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveDragBlock(null);

        if (!over || !activeLessonContent) return;

        const blocks = activeLessonContent?.blocks || [];
        const isNewBlock = active.data.current?.fromSidebar;
        const activeId = active.id;
        const overId = over.id;

        try {
            if (isNewBlock) {
                // NEW BLOCK from sidebar - add to slot
                const blockType = active.data.current?.type;

                // Determine target slot - over could be a slot ID or a block ID
                let targetSlotId: string;
                const overBlock = blocks.find((b: LessonBlock) => b.id === overId);

                if (overBlock) {
                    // Dropped over an existing block - use its slot
                    targetSlotId = overBlock.slot_id;
                } else {
                    // Dropped over a slot directly
                    targetSlotId = overId as string;
                }

                const currentSlotBlocks = blocks.filter((b: LessonBlock) => b.slot_id === targetSlotId);
                await addBlock(targetSlotId, blockType, currentSlotBlocks.length);

                // NOTE: Don't reload lesson content - addBlock already updates local state
                // Reloading would overwrite local changes with old API data

                toast.success('Đã thêm block');
                markAsChanged();
            } else {
                // EXISTING BLOCK - reorder or move
                const blockId = activeId as number;
                const sourceBlock = blocks.find((b: LessonBlock) => b.id === blockId);

                if (!sourceBlock) return;

                // Check if dropped on another block (for reordering)
                const overBlock = blocks.find((b: LessonBlock) => b.id === overId);

                if (overBlock) {
                    // Reordering within slot or moving between slots
                    if (sourceBlock.slot_id === overBlock.slot_id) {
                        // REORDER within same slot
                        const slotBlocks = blocks.filter((b: LessonBlock) => b.slot_id === sourceBlock.slot_id)
                            .sort((a, b) => a.order_index - b.order_index);

                        const oldIndex = slotBlocks.findIndex((b: LessonBlock) => b.id === blockId);
                        const newIndex = slotBlocks.findIndex((b: LessonBlock) => b.id === overId);

                        if (oldIndex !== newIndex) {
                            // Update order for all blocks in slot
                            const newOrder = arrayMove(slotBlocks, oldIndex, newIndex);
                            for (let i = 0; i < newOrder.length; i++) {
                                const block = newOrder[i] as LessonBlock;
                                if (block.order_index !== i) {
                                    await updateBlock(block.id, { order_index: i });
                                }
                            }

                            // NOTE: Don't reload lesson content - updateBlock already updates local state
                            // Reloading would overwrite local changes with old API data

                            markAsChanged();
                            toast.success('Đã sắp xếp lại block');
                        }
                    } else {
                        // Move to different slot at specific position
                        await moveBlock(blockId, overBlock.slot_id, overBlock.order_index);

                        // NOTE: Don't reload lesson content - moveBlock already updates local state
                        // Reloading would overwrite local changes with old API data

                        markAsChanged();
                    }
                } else {
                    // Dropped on a slot (not on a block)
                    const targetSlotId = overId as string;
                    if (sourceBlock.slot_id !== targetSlotId) {
                        const targetSlotBlocks = blocks.filter((b: LessonBlock) => b.slot_id === targetSlotId);
                        await moveBlock(blockId, targetSlotId, targetSlotBlocks.length);

                        // NOTE: Don't reload lesson content - moveBlock already updates local state
                        // Reloading would overwrite local changes with old API data

                        markAsChanged();
                    }
                }
            }
        } catch (err) {
            console.error('Drag end error:', err);
        }
    };

    const handleBlockUpdate = async (blockId: number, updates: Partial<LessonBlock>) => {
        try {
            await updateBlock(blockId, updates);

            // NOTE: Don't reload lesson content - updateBlock already updates local state
            // Reloading would overwrite local changes with old API data

            markAsChanged();
        } catch (err) {
            toast.error('Cập nhật block thất bại');
        }
    };

    const handleBlockDelete = async (blockId: number) => {
        // Note: Modal handled by keyboard handler or direct call with modal already shown
        // Remove the window.confirm check since modal handles it
        try {
            await deleteBlock(blockId);

            // NOTE: Don't reload lesson content - deleteBlock already updates local state
            // Reloading would overwrite local changes with old API data

            if (selectedBlockId === blockId) {
                setSelectedBlockId(null);
            }
            markAsChanged();
        } catch (err) {
            toast.error('Xóa block thất bại');
        }
    };

    // Loading state - use unified hook's loading state
    if (isLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-slate-100">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                    <p className="text-slate-600">Đang tải khóa học...</p>
                </div>
            </div>
        );
    }

    // Error state - use unified hook's error state
    if (error) {
        return (
            <div className="h-screen flex items-center justify-center bg-slate-100">
                <div className="text-center max-w-md">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Không thể tải khóa học</h2>
                    <p className="text-slate-600 mb-6">{error || 'Không tìm thấy khóa học'}</p>
                    <button
                        onClick={handleBack}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Quay lại
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen flex flex-col bg-slate-100">
            {/* Custom Header - NO MenuSidebar */}
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 z-50">
                <div className="flex items-center gap-4">
                    {/* Back Button */}
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <ChevronLeft size={20} />
                        <span className="font-medium">Quay lại khóa học</span>
                    </button>

                    {/* Course Title */}
                    <div className="border-l border-slate-300 pl-4">
                        <h1 className="text-lg font-bold text-slate-800">
                            {courseData?.courseInfo?.title || 'Course'}
                        </h1>
                        <p className="text-xs text-slate-500">
                            Lesson Builder - {
                                courseData?.activeLessonId
                                    ? (() => {
                                        const title = courseData?.sections
                                            ?.flatMap(s => s.lessons)
                                            ?.find(l => l.id.toString() === courseData?.activeLessonId)?.title || '';
                                        return title || '(Untitled)';
                                    })()
                                    : '(No lesson selected)'
                            }
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    {/* Status Badge */}
                    <div className="flex items-center gap-2">
                        {courseData?.courseInfo?.status === 'DRAFT' ? (
                            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium border border-yellow-200">
                                <AlertCircle size={14} />
                                Bản nháp
                            </span>
                        ) : courseData?.courseInfo?.status === 'PENDING' ? (
                            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200">
                                <Clock size={14} />
                                Chờ duyệt
                            </span>
                        ) : courseData?.courseInfo?.status === 'REJECTED' ? (
                            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-sm font-medium border border-red-200">
                                <AlertCircle size={14} />
                                Bị từ chối
                            </span>
                        ) : (
                            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200">
                                <CheckCircle2 size={14} />
                                Đã xuất bản
                            </span>
                        )}
                    </div>

                    {/* Auto-save Indicator */}
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        {contextIsSaving ? (
                            <>
                                <Loader2 size={12} className="animate-spin" />
                                <span>Đang lưu...</span>
                            </>
                        ) : hasChanges ? (
                            <>
                                <Clock size={12} />
                                <span>Chưa lưu thay đổi</span>
                            </>
                        ) : (
                            <>
                                <CheckCircle2 size={12} className="text-green-600" />
                                <span>Đã lưu tất cả</span>
                            </>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 border-l border-slate-300 pl-4">
                        {/* Show message and withdraw button when course is pending review */}
                        {courseData?.courseInfo?.status === 'PENDING' && (
                            <>
                                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm">
                                    <Clock size={16} />
                                    <span>Khóa học đang chờ admin duyệt</span>
                                </div>
                                <button
                                    onClick={handleWithdrawSubmission}
                                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors"
                                >
                                    <X size={16} />
                                    Hủy duyệt
                                </button>
                            </>
                        )}

                        {/* Show message when course is rejected */}
                        {courseData?.courseInfo?.status === 'REJECTED' && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg text-sm">
                                <AlertCircle size={16} />
                                <span>Khóa học bị từ chối - Vui lòng chỉnh sửa và gửi lại</span>
                            </div>
                        )}

                        <button
                            onClick={() => setIsPreviewMode(!isPreviewMode)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isPreviewMode
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                        >
                            <Eye size={16} />
                            {isPreviewMode ? 'Chỉnh sửa' : 'Xem trước'}
                        </button>

                        {!isPreviewMode && isEditable && (
                            <>
                                <button
                                    onClick={handleManualSave}
                                    disabled={contextIsSaving}
                                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 disabled:opacity-50 transition-colors"
                                >
                                    <Save size={16} />
                                    Lưu nháp
                                </button>

                                <button
                                    onClick={handleSubmitForReview}
                                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-all"
                                >
                                    <Send size={16} />
                                    Gửi duyệt
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Editor */}
            <div className="flex-1 flex overflow-hidden">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    {/* MenuSidebar (Left) - Icon Rail + Panels */}
                    {!isPreviewMode && (
                        <MenuSidebar
                            isEditable={isEditable}
                            templates={templates}
                            onApplyTemplate={(templateKey) => {
                                const template = templates[templateKey];
                                if (!template || !activeLessonContent) return;

                                // Show confirmation warning about data loss
                                setConfirmModal({
                                    isOpen: true,
                                    title: 'Áp dụng Template?',
                                    message: 'Áp dụng template sẽ thay thế toàn bộ nội dung hiện tại. Bạn có chắc chắn không?',
                                    onConfirm: async () => {
                                        try {
                                            // Delete all existing blocks first
                                            for (const block of activeLessonContent!.blocks) {
                                                await deleteBlock(block.id);
                                            }

                                            // Change layout if different
                                            const currentLayout = activeLessonContent?.layoutType || 'single';
                                            if (template.layout && template.layout !== currentLayout) {
                                                await updateLayout(template.layout);
                                            }

                                            // Apply template content - add blocks for each slot
                                            for (const [slotId, blocks] of Object.entries(template.content)) {
                                                const slotBlocks = blocks as any[];
                                                for (let i = 0; i < slotBlocks.length; i++) {
                                                    const blockData = slotBlocks[i];
                                                    await addBlock(slotId, blockData.type, i);
                                                }
                                            }

                                            // NOTE: Don't reload lesson content - template operations already update local state
                                            // Reloading would overwrite local changes with old API data

                                            markAsChanged();
                                            toast.success(`Áp dụng template "${template.title || templateKey}" thành công!`);
                                        } catch (err) {
                                            console.error('Failed to apply template:', err);
                                            toast.error('Áp dụng template thất bại');
                                        }
                                    }
                                });
                            }}
                            onCreateTemplate={(name) => {
                                // Create template from current lesson
                                if (!activeLessonContent) {
                                    toast.error('Không có nội dung bài học để lưu template');
                                    return;
                                }

                                const templateKey = `template-${Date.now()}`;

                                // Group blocks by slot
                                const content: Record<string, any[]> = {};
                                for (const block of activeLessonContent.blocks) {
                                    if (!content[block.slot_id]) {
                                        content[block.slot_id] = [];
                                    }
                                    content[block.slot_id].push({
                                        type: block.type,
                                        content: block.content,
                                        settings: block.settings
                                    });
                                }

                                // Add to templates state
                                setTemplates(prev => ({
                                    ...prev,
                                    [templateKey]: {
                                        title: name,
                                        layout: activeLessonContent!.layoutType,
                                        content
                                    }
                                }));

                                toast.success(`Đã lưu template "${name}" thành công!`);
                            }}
                            onDeleteTemplate={(key) => {
                                // Remove from templates
                                setTemplates(prev => {
                                    const newTemplates = { ...prev };
                                    delete newTemplates[key];
                                    return newTemplates;
                                });
                                toast.success(`Đã xóa template`);
                            }}
                            onAIGenerate={(scope, prompt, files) => {
                                toast(`AI Generate ${scope}: ${prompt} (${files.length} files)`);
                                // TODO: AI generation
                            }}
                        />
                    )}

                    {/* Canvas (Center) */}
                    <div className="flex-1 overflow-y-auto">
                        {courseData?.activeLessonId ? (
                            <>
                                {activeLessonContent ? (
                                    <SlotBasedCanvas
                                        lessonVersion={{
                                            id: activeLessonContent.versionId,
                                            layout_type: activeLessonContent.layoutType,
                                            metadata: activeLessonContent.metadata,
                                        } as any}
                                        layout={getLayoutFromType(activeLessonContent.layoutType)}
                                        blocks={activeLessonContent.blocks || []}
                                        selectedBlockId={selectedBlockId}
                                        onSelectBlock={(id) => {
                                            setSelectedBlockId(id);
                                            setSelectedSectionId(null);
                                            setSelectedLessonId(null);
                                            setIsLessonSettingsOpen(false);
                                        }}
                                        onSelectLesson={() => {
                                            setSelectedBlockId(null);
                                            setIsLessonSettingsOpen(true);
                                        }}
                                        onUpdateBlock={handleBlockUpdate}
                                        onDeleteBlock={handleBlockDelete}
                                        isPreviewMode={isPreviewMode}
                                    />
                                ) : (
                                    <div className="h-full flex items-center justify-center">
                                        <div className="text-center max-w-md">
                                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Đang tải nội dung bài học</h3>
                                            <p className="text-slate-600 text-sm">
                                                Vui lòng chờ trong khi chúng tôi tải nội dung cho bài học này.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="h-full flex items-center justify-center">
                                <div className="text-center max-w-md">
                                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <BookOpen className="w-8 h-8 text-slate-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Chưa chọn bài học</h3>
                                    <p className="text-slate-600 text-sm mb-4">
                                        Chọn một bài học từ khung bên trái để bắt đầu sửa.
                                    </p>
                                    <div className="text-xs text-slate-500 bg-slate-50 rounded-lg p-3">
                                        <p className="font-medium mb-1">Mô tả:</p>
                                        <ul className="text-left space-y-1">
                                            <li>1. Chọn một chương từ danh sách chương</li>
                                            <li>2. Click vào bài học bạn muốn sửa</li>
                                            <li>3. Bắt đầu thêm nội dung và chỉnh sửa</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Property Panel (Right) */}
                    {!isPreviewMode && isEditable && (selectedBlockId || isLessonSettingsOpen || selectedSectionId) && (
                        <div className="w-80 flex-shrink-0 bg-white border-l border-slate-200 overflow-y-auto">
                            {/* Section Settings */}
                            {selectedSectionId ? (
                                <SectionSettingsPanel
                                    sectionId={selectedSectionId}
                                    onClose={() => setSelectedSectionId(null)}
                                    onDelete={() => {
                                        // Find section to show lesson count in confirmation
                                        const section = courseData?.sections?.find(s => s.id === selectedSectionId);
                                        const lessonCount = section?.lessons?.length || 0;

                                        setConfirmModal({
                                            isOpen: true,
                                            title: 'Xóa chương',
                                            message: lessonCount > 0
                                                ? `Xóa chương này sẽ xóa toàn bộ ${lessonCount} bài học bên trong. Bạn có chắc chắn không?`
                                                : 'Bạn có chắc chắn muốn xóa chương này không?',
                                            onConfirm: () => {
                                                deleteSection(selectedSectionId);
                                                setSelectedSectionId(null);
                                                toast.success('Đã xóa chương');
                                            }
                                        });
                                    }}
                                />
                            ) : isLessonSettingsOpen ? (
                                <LessonSettingsPanel
                                    lessonId={courseData?.activeLessonId?.toString() || ''}
                                    isOpen={isLessonSettingsOpen}
                                    onDelete={() => {
                                        setConfirmModal({
                                            isOpen: true,
                                            title: 'Xóa bài học',
                                            message: 'Bạn có chắc chắn muốn xóa bài học này? Tất cả nội dung sẽ bị xóa.',
                                            onConfirm: () => {
                                                if (courseData?.activeLessonId) {
                                                    const lessonId = courseData?.activeLessonId;
                                                    deleteLesson(lessonId);
                                                    setIsLessonSettingsOpen(false);

                                                    // Navigate to first remaining lesson or course page
                                                    const firstLesson = courseData?.sections
                                                        ?.flatMap(s => s.lessons)
                                                        ?.find(l => l.id !== lessonId);

                                                    if (firstLesson) {
                                                        navigate(`/instructor/courses/${courseId}/lesson-builder/${firstLesson.id}`);
                                                    } else {
                                                        navigate(`/instructor/courses/${courseId}`);
                                                    }
                                                }
                                            }
                                        });
                                    }}
                                    onClose={() => {
                                        setIsLessonSettingsOpen(false);
                                        setSelectedLessonId(null);
                                    }}
                                />
                            ) : selectedBlockId ? (
                                <PropertyPanel
                                    block={
                                        activeLessonContent?.blocks.find(b => b.id === selectedBlockId) || null
                                    }
                                    onUpdate={(updates) => {
                                        if (selectedBlockId) {
                                            handleBlockUpdate(selectedBlockId, updates);
                                        }
                                    }}
                                    onClose={() => setSelectedBlockId(null)}
                                />
                            ) : null}
                        </div>
                    )}
                </DndContext>
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                isOpen={confirmModal.isOpen}
                title={confirmModal.title}
                message={confirmModal.message}
                onConfirm={confirmModal.onConfirm}
                onCancel={() => setConfirmModal({ ...confirmModal, isOpen: false })}
                variant="danger"
            />
        </div>
    );
}

/**
 * Main export component that wraps with Context Provider
 * This ensures all child components have access to course data
 */
export default function LessonBuilderPage() {
    const { courseId } = useParams<{ courseId: string }>();

    if (!courseId) {
        return (
            <div className="h-screen flex items-center justify-center bg-slate-100">
                <div className="text-center">
                    <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Invalid Course ID</h2>
                    <p className="text-slate-600">Please provide a valid course ID.</p>
                </div>
            </div>
        );
    }

    return (
        <LessonBuilderProvider courseId={parseInt(courseId)}>
            <LessonBuilderContent />
        </LessonBuilderProvider>
    );
}

