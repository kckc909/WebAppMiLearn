import { useState, useCallback, useEffect, useRef } from 'react';
import { coursesApi } from '../api/courses.api';

export const useCourseDataManager = (courseId: number) => {
    const [courseData, setCourseData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasChanges, setHasChanges] = useState(false);

    // Ref for debounce timer
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, []);

    const fetchCourseData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Fetch course info
            const courseResponse = await coursesApi.getById(courseId);
            if (!courseResponse.success) {
                throw new Error(courseResponse.error || 'Failed to fetch course');
            }

            // Fetch sections
            const sectionsResponse = await coursesApi.getSections(courseId);
            if (!sectionsResponse.success) {
                throw new Error(sectionsResponse.error || 'Failed to fetch sections');
            }

            const sections = sectionsResponse.data || [];

            // Fetch lessons for each section
            const sectionsWithLessons = await Promise.all(
                sections.map(async (section: any) => {
                    const lessonsResponse = await coursesApi.getLessonsBySection(section.id);
                    return {
                        ...section,
                        lessons: lessonsResponse.success ? (lessonsResponse.data || []) : []
                    };
                })
            );

            setCourseData({
                courseInfo: {
                    id: courseResponse.data.id,
                    title: courseResponse.data.title,
                    short_description: courseResponse.data.short_description || '',
                    description: courseResponse.data.description || '',
                    category_id: courseResponse.data.category_id,
                    level: courseResponse.data.level || 'ALL_LEVELS',
                    language: courseResponse.data.language || 'Vietnamese',
                    price: courseResponse.data.price || 0,
                    discount_price: courseResponse.data.discount_price || 0,
                    thumbnail_url: courseResponse.data.thumbnail_url || '',
                    status: courseResponse.data.status,
                    instructor_id: courseResponse.data.instructor_id,
                    what_you_will_learn: courseResponse.data.what_you_will_learn || [],
                    requirements: courseResponse.data.requirements || []
                },
                sections: sectionsWithLessons,
                lessonsBySection: new Map(
                    sectionsWithLessons.map((s: any) => [s.id, s.lessons])
                ),
                lessonContentCache: new Map(),
                activeLessonId: null,
                pendingChanges: {
                    sections: { created: [], updated: [], deleted: [] },
                    lessons: { created: [], updated: [], deleted: [] },
                    lessonContent: { modified: new Map() }
                },
                tempIdToRealId: new Map()
            });
        } catch (err: any) {
            setError(err.message || 'Failed to load course data');
        } finally {
            setIsLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchCourseData();
    }, [fetchCourseData]);

    const selectLesson = useCallback(async (lessonId: string, forceRefresh = false) => {
        console.log('[CourseDataManager] selectLesson called:', { lessonId, forceRefresh, hasCached: courseData?.lessonContentCache.has(lessonId) });

        if (!courseData) {
            return;
        }

        // Check if already cached and not forcing refresh
        if (!forceRefresh && courseData.lessonContentCache.has(lessonId)) {
            console.log('[CourseDataManager] Using cached lesson content');
            setCourseData(prev => ({
                ...prev,
                activeLessonId: lessonId
            }));
            return;
        }

        console.log('[CourseDataManager] Fetching lesson content from API...');
        try {
            const lessonResponse = await coursesApi.getLessonById(parseInt(lessonId));

            if (lessonResponse.success && lessonResponse.data) {
                const lessonData = lessonResponse.data;
                
                // Backend returns layout_preset, not layout
                const layoutFromDb = lessonData.layout_preset || lessonData.layout || 'single';
                
                const lessonContent = {
                    versionId: lessonData.version_id || lessonData.id,
                    layoutType: layoutFromDb,
                    blocks: lessonData.blocks || [],
                    metadata: lessonData.metadata || {}
                };

                console.log('[CourseDataManager] Lesson content loaded:', { 
                    lessonId, 
                    layout: lessonContent.layoutType,
                    layoutFromDb: lessonData.layout_preset,
                    blocksCount: lessonContent.blocks.length
                });

                setCourseData(prev => ({
                    ...prev,
                    activeLessonId: lessonId,
                    lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, lessonContent)
                }));

            } else {
                // Fallback: create empty lesson content
                const fallbackContent = {
                    versionId: parseInt(lessonId),
                    layoutType: 'single',
                    blocks: [],
                    metadata: {}
                };

                setCourseData(prev => ({
                    ...prev,
                    activeLessonId: lessonId,
                    lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, fallbackContent)
                }));

                console.log('[CourseDataManager] Created fallback content for lesson:', lessonId);
            }
        } catch (err: any) {
            console.error('[CourseDataManager] Error fetching lesson content:', err);
            console.error('[CourseDataManager] Error details:', {
                message: err.message,
                status: err.response?.status,
                statusText: err.response?.statusText,
                data: err.response?.data
            });

            // Fallback: create empty lesson content even on error
            const fallbackContent = {
                versionId: parseInt(lessonId),
                layoutType: 'single',
                blocks: [],
                metadata: {}
            };

            setCourseData(prev => ({
                ...prev,
                activeLessonId: lessonId,
                lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, fallbackContent)
            }));

            console.log('[CourseDataManager] Created fallback content due to error for lesson:', lessonId);
        } finally {
            setIsLoading(false);
        }
    }, [courseData]);

    const activeLessonContent = courseData?.activeLessonId
        ? courseData.lessonContentCache.get(courseData.activeLessonId)
        : null;

    const performSave = useCallback(async (showSuccessMessage = false) => {
        if (!courseData || !hasChanges) {
            console.log('[CourseDataManager] Save skipped - no courseData or no changes');
            return;
        }

        console.log('[CourseDataManager] Saving course data...', { courseId: courseData.courseInfo.id, hasChanges, showSuccessMessage });
        console.log('[CourseDataManager] Course data to save:', {
            courseInfo: courseData.courseInfo,
            sectionsCount: courseData.sections?.length || 0,
            sections: courseData.sections
        });
        setIsSaving(true);
        try {
            // Validate data before sending
            if (!courseData.courseInfo?.id) {
                console.error('[CourseDataManager] Error: courseInfo.id is missing');
                if (showSuccessMessage) {
                    const { toast } = await import('react-hot-toast');
                    toast.error('Không thể lưu: ID khóa học không hợp lệ');
                }
                return;
            }

            if (!courseData.sections || !Array.isArray(courseData.sections)) {
                console.error('[CourseDataManager] Error: sections data is invalid', courseData.sections);
                if (showSuccessMessage) {
                    const { toast } = await import('react-hot-toast');
                    toast.error('Không thể lưu: Dữ liệu sections không hợp lệ');
                }
                return;
            }

            // Clean sections data - remove blocks before sending
            const cleanSections = courseData.sections.map(section => ({
                ...section,
                lessons: section.lessons.map(lesson => {
                    // Remove blocks from lesson object (blocks are saved separately)
                    const { blocks, ...lessonWithoutBlocks } = lesson;
                    return lessonWithoutBlocks;
                })
            }));

            // Call the actual API to save course structure (without blocks)
            const savePayload = {
                sections: cleanSections,
                course_updates: courseData.courseInfo
            };
            console.log('[CourseDataManager] Save payload (sections count):', cleanSections.length);

            const saveResponse = await coursesApi.syncCourseStructure(courseData.courseInfo.id, savePayload);

            console.log('[CourseDataManager] Save response:', saveResponse);

            if (saveResponse.success) {
                // Step 2: Save lesson content (blocks) for lessons in cache
                console.log('[CourseDataManager] Saving lesson content (blocks)...');
                const lessonContentPromises: Promise<any>[] = [];
                
                courseData.lessonContentCache.forEach((content, lessonId) => {
                    const lessonIdStr = String(lessonId);
                    // Skip temp lessons
                    if (lessonIdStr.startsWith('temp_')) {
                        console.log(`[CourseDataManager] Skipping temp lesson: ${lessonId}`);
                        return;
                    }

                    // Save blocks and layout for this lesson
                    const lessonUpdateData = {
                        layout_preset: content.layoutType,  // Fixed: use layout_preset
                        blocks: content.blocks || []
                    };

                    console.log(`[CourseDataManager] Saving lesson ${lessonId} content:`, {
                        layout: lessonUpdateData.layout_preset,
                        blocksCount: lessonUpdateData.blocks.length
                    });

                    lessonContentPromises.push(
                        coursesApi.updateLesson(parseInt(lessonId), lessonUpdateData)
                            .then(response => {
                                if (response.success) {
                                    console.log(`[CourseDataManager] Lesson ${lessonId} content saved successfully`);
                                } else {
                                    console.error(`[CourseDataManager] Failed to save lesson ${lessonId} content:`, response.error);
                                }
                                return response;
                            })
                            .catch(err => {
                                console.error(`[CourseDataManager] Error saving lesson ${lessonId} content:`, err);
                                return { success: false, error: err.message };
                            })
                    );
                });

                // Wait for all lesson content saves to complete
                if (lessonContentPromises.length > 0) {
                    await Promise.all(lessonContentPromises);
                    console.log('[CourseDataManager] All lesson content saved');
                }

                setHasChanges(false);

                // Merge save response data with current state intelligently
                if (saveResponse.data) {
                    setCourseData(prev => {
                        // Map temp IDs to real IDs from backend response
                        const tempIdMapping = new Map<string, string>();
                        
                        // If backend returns sections, map temp IDs to real IDs
                        if (saveResponse.data.sections) {
                            // Match sections by title and order to map temp IDs to real IDs
                            prev.sections.forEach((localSection, index) => {
                                const localId = String(localSection.id); // Convert to string for comparison
                                if (localId.startsWith('temp_')) {
                                    const matchedSection = saveResponse.data.sections.find(
                                        (s: any) => s.title === localSection.title && s.order_index === index
                                    );
                                    if (matchedSection) {
                                        tempIdMapping.set(localId, String(matchedSection.id));
                                    }
                                }
                            });

                            // Update sections: replace temp IDs with real IDs, keep local changes
                            const updatedSections = prev.sections.map(localSection => {
                                const localId = String(localSection.id);
                                if (localId.startsWith('temp_')) {
                                    const realId = tempIdMapping.get(localId);
                                    if (realId) {
                                        return { ...localSection, id: realId };
                                    }
                                }
                                // Keep local section data (it's more up-to-date than backend)
                                return localSection;
                            });

                            console.log('[CourseDataManager] Temp ID mapping:', Array.from(tempIdMapping.entries()));

                            return {
                                ...prev,
                                courseInfo: saveResponse.data.courseInfo || prev.courseInfo,
                                sections: updatedSections,
                                activeLessonId: prev.activeLessonId,
                                lessonContentCache: prev.lessonContentCache,
                                tempIdToRealId: tempIdMapping
                            };
                        }

                        // If no sections in response, keep current state
                        return {
                            ...prev,
                            courseInfo: saveResponse.data.courseInfo || prev.courseInfo,
                            activeLessonId: prev.activeLessonId,
                            lessonContentCache: prev.lessonContentCache
                        };
                    });
                }

                if (showSuccessMessage) {
                    const { toast } = await import('react-hot-toast');
                    toast.success('Lưu thành công!');
                }
            } else {
                console.error('[CourseDataManager] Save failed:', saveResponse.error);
                if (showSuccessMessage) {
                    const { toast } = await import('react-hot-toast');
                    toast.error(`Lưu thất bại: ${saveResponse.error || 'Unknown error'}`);
                }
            }
        } catch (err: any) {
            console.error('[CourseDataManager] Error saving course:', err);
            if (showSuccessMessage) {
                const { toast } = await import('react-hot-toast');
                toast.error('Lưu thất bại. Vui lòng thử lại.');
            }
        } finally {
            setIsSaving(false);
        }
    }, [courseData, hasChanges]);

    const markAsChanged = useCallback(() => {
        console.log('[CourseDataManager] markAsChanged called');
        setHasChanges(true);
        
        // Clear existing timer
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
            console.log('[CourseDataManager] Cleared existing AutoSave timer');
        }
        
        // Set new timer for AutoSave (3 seconds)
        debounceTimerRef.current = setTimeout(() => {
            console.log('[CourseDataManager] AutoSave triggered after 3 seconds');
            performSave(false);
        }, 3000);
        
        console.log('[CourseDataManager] AutoSave timer set for 3 seconds');
    }, [performSave]);

    const addSection = () => {
        if (!courseData) return;

        console.log('[CourseDataManager] addSection called');

        // Generate temporary ID
        const newSectionId = `temp_section_${Date.now()}`;

        // Create new section object
        const newSection = {
            id: newSectionId,
            course_id: courseData.courseInfo.id,
            title: 'Chương mới',
            order_index: courseData.sections.length,
            description: '',
            lessons: []
        };

        // Update local state
        setCourseData(prev => ({
            ...prev,
            sections: [...prev.sections, newSection]
        }));

        console.log(`[CourseDataManager] Section added with temp ID: ${newSectionId}`);

        markAsChanged();

        return newSectionId;
    };

    const updateSection = async (sectionId: string, updates: any) => {
        if (!courseData) return;

        console.log(`[CourseDataManager] updateSection called:`, { sectionId, updates });

        // ALWAYS update local state first (for immediate UI feedback)
        setCourseData(prev => ({
            ...prev,
            sections: prev.sections.map(s =>
                s.id === sectionId ? { ...s, ...updates } : s
            )
        }));

        console.log(`[CourseDataManager] Local state updated for section ${sectionId}`);

        // Mark as changed to trigger AutoSave (which will call syncCourseStructure)
        markAsChanged();
    };

    const deleteSection = (sectionId: string) => {
        if (!courseData) return;

        setCourseData(prev => ({
            ...prev,
            sections: prev.sections.filter(s => s.id !== sectionId)
        }));

        markAsChanged();
    };

    const reorderSections = (newOrder: string[]) => {
        if (!courseData) return;

        const sectionMap = new Map<string, any>(courseData.sections.map(s => [s.id, s]));

        const reorderedSections = newOrder.map((sectionId, index): any | null => {
            const section = sectionMap.get(sectionId);
            if (section) {
                return { ...section, order_index: index };
            }
            return null;
        }).filter((section): section is any => section !== null);

        setCourseData(prev => ({
            ...prev,
            sections: reorderedSections
        }));

        markAsChanged();
    };

    const addLesson = async (sectionId: string): Promise<string | null> => {
        if (!courseData) return null;

        // Get current section to determine order
        const section = courseData.sections.find(s => s.id === sectionId);
        const orderIndex = section ? section.lessons.length : 0;

        // Generate temporary ID
        const newLessonId = `temp_lesson_${Date.now()}`;

        // Create new lesson object
        const newLesson = {
            id: newLessonId,
            section_id: sectionId,
            title: 'Bài học mới',
            order_index: orderIndex,
            lesson_type: 'NORMAL',
            layout_preset: 'single',
            blocks: []
        };

        // Update local state
        setCourseData(prev => ({
            ...prev,
            sections: prev.sections.map(s =>
                s.id === sectionId
                    ? { ...s, lessons: [...s.lessons, newLesson] }
                    : s
            )
        }));

        markAsChanged();
        return newLessonId;
    };

    const updateLesson = async (lessonId: string, updates: any, immediate = false) => {
        console.log(`[CourseDataManager] updateLesson called:`, { lessonId, updates, immediate });

        // Check if this is a temporary lesson (newly created)
        const lessonIdStr = String(lessonId); // Convert to string for comparison
        const isTempLesson = lessonIdStr.startsWith('temp_');

        // SPECIAL CASE: If only updating allow_preview, call API directly without triggering auto-save
        const isOnlyAllowPreview = Object.keys(updates).length === 1 && updates.hasOwnProperty('allow_preview');
        
        if (isOnlyAllowPreview && !isTempLesson) {
            try {
                const response = await coursesApi.updateLesson(parseInt(lessonId), { allow_preview: updates.allow_preview });
                if (response.success) {
                    console.log(`[CourseDataManager] allow_preview updated successfully for lesson ${lessonId}`);
                    
                    // Update local state only (no auto-save trigger)
                    setCourseData(prev => {
                        if (!prev) return prev;

                        const updatedSections = prev.sections.map(section => {
                            const hasLesson = section.lessons.some(lesson => String(lesson.id) === lessonIdStr);
                            if (!hasLesson) return section;

                            return {
                                ...section,
                                lessons: section.lessons.map(lesson =>
                                    String(lesson.id) === lessonIdStr ? { ...lesson, ...updates } : lesson
                                )
                            };
                        });

                        return {
                            ...prev,
                            sections: updatedSections
                        };
                    });
                    
                    return; // Exit early, don't trigger auto-save
                } else {
                    console.error(`[CourseDataManager] Failed to update allow_preview:`, response.error);
                    const { toast } = await import('react-hot-toast');
                    toast.error('Không thể cập nhật học thử');
                    return;
                }
            } catch (err: any) {
                console.error('[CourseDataManager] Error updating allow_preview:', err);
                const { toast } = await import('react-hot-toast');
                toast.error('Có lỗi xảy ra khi cập nhật học thử');
                return;
            }
        }

        // NORMAL CASE: Update local state first (for immediate UI feedback)
        setCourseData(prev => {
            if (!prev) return prev;

            // Create completely new sections array with updated lesson
            const updatedSections = prev.sections.map(section => {
                // Check if this section contains the lesson (compare as strings)
                const hasLesson = section.lessons.some(lesson => String(lesson.id) === lessonIdStr);
                if (!hasLesson) return section;

                // Create new section with updated lessons
                return {
                    ...section,
                    lessons: section.lessons.map(lesson =>
                        String(lesson.id) === lessonIdStr ? { ...lesson, ...updates } : lesson
                    )
                };
            });

            console.log(`[CourseDataManager] Local state updated for lesson ${lessonId}`);

            return {
                ...prev,
                sections: updatedSections
            };
        });

        // Update cached lesson content if exists
        if (courseData?.lessonContentCache.has(lessonIdStr)) {
            const cachedContent = courseData.lessonContentCache.get(lessonIdStr);
            if (cachedContent) {
                const updatedContent = {
                    ...cachedContent,
                    metadata: {
                        ...cachedContent.metadata,
                        ...updates
                    }
                };
                setCourseData(prev => {
                    if (!prev) return prev;
                    const newCache = new Map(prev.lessonContentCache);
                    newCache.set(lessonIdStr, updatedContent);
                    return {
                        ...prev,
                        lessonContentCache: newCache
                    };
                });
            }
        }

        // Mark as changed to trigger AutoSave
        markAsChanged();

        // For existing lessons, call API in background (don't block UI)
        if (!isTempLesson) {
            try {
                // Only send the fields that were updated, not the entire lesson object
                const cleanUpdates = { ...updates };
                
                // Remove blocks if not explicitly being updated (blocks are saved separately)
                if (!updates.hasOwnProperty('blocks')) {
                    delete cleanUpdates.blocks;
                }
                
                // Remove layout_preset if not explicitly being updated
                if (!updates.hasOwnProperty('layout_preset')) {
                    delete cleanUpdates.layout_preset;
                }
                
                console.log(`[CourseDataManager] Sending clean updates for lesson ${lessonId}:`, cleanUpdates);
                
                const response = await coursesApi.updateLesson(parseInt(lessonId), cleanUpdates);
                if (response.success) {
                    console.log(`[CourseDataManager] API update successful for lesson ${lessonId}`);
                } else {
                    console.error(`[CourseDataManager] API update failed for lesson ${lessonId}:`, response.error);
                }
            } catch (err: any) {
                console.error('[CourseDataManager] Error updating lesson via API:', err);
                // Don't revert local state - let AutoSave handle it
            }
        }
    };

    const deleteLesson = async (lessonId: string) => {
        if (!courseData) return;

        const lessonIdStr = String(lessonId); // Convert to string for comparison
        console.log(`[CourseDataManager] deleteLesson called:`, { lessonId: lessonIdStr });

        try {
            // Check if this is a temporary lesson (newly created)
            const isTempLesson = lessonIdStr.startsWith('temp_');

            if (!isTempLesson) {
                // For existing lessons, call API to delete from backend
                const axiosInstance = (await import('../api/axiosInstance')).default;
                const response = await axiosInstance.delete(`/api/lessons/${parseInt(lessonId)}`);
                if (response.status !== 200 && response.status !== 204) {
                    console.error('[CourseDataManager] API error deleting lesson:', response.data);
                    return;
                }
                console.log(`[CourseDataManager] API delete successful for lesson ${lessonIdStr}`);
            }

            // Find section containing the lesson
            const sectionWithLesson = courseData.sections.find(section =>
                section.lessons.some(lesson => String(lesson.id) === lessonIdStr)
            );

            if (!sectionWithLesson) {
                console.warn(`[CourseDataManager] Lesson ${lessonIdStr} not found in any section`);
                return;
            }

            // Update local state - IMPORTANT: Create completely new objects
            setCourseData(prev => {
                const updatedSections = prev.sections.map(section =>
                    section.id === sectionWithLesson.id
                        ? {
                            ...section,
                            lessons: section.lessons.filter(lesson => String(lesson.id) !== lessonIdStr)
                        }
                        : section
                );

                console.log(`[CourseDataManager] Local state updated - lesson ${lessonIdStr} removed`);

                return {
                    ...prev,
                    sections: updatedSections
                };
            });

            // Clear lesson content cache if it was the active lesson
            if (String(courseData.activeLessonId) === lessonIdStr) {
                setCourseData(prev => {
                    const newCache = new Map(prev.lessonContentCache);
                    newCache.delete(lessonIdStr);
                    return {
                        ...prev,
                        activeLessonId: null,
                        lessonContentCache: newCache
                    };
                });
            }

            markAsChanged();
        } catch (err: any) {
            console.error('[CourseDataManager] Error deleting lesson:', err);
        }
    };

    const updateBlocks = async (blocks: any[]) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        const updatedContent = currentContent
            ? { ...currentContent, blocks }
            : { blocks };

        setCourseData(prev => ({
            ...prev,
            lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
        }));

        markAsChanged();
    };

    const moveBlock = async (blockId: number, targetSlotId: string, targetOrder: number) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        if (!currentContent) return;

        console.log('[CourseDataManager] moveBlock called:', { blockId, targetSlotId, targetOrder });

        const updatedContent = {
            ...currentContent,
            blocks: currentContent.blocks.map((block: any) =>
                block.id === blockId
                    ? { ...block, slot_id: targetSlotId, order_index: targetOrder } // Fixed: use snake_case
                    : block
            )
        };

        console.log('[CourseDataManager] moveBlock - block moved');

        setCourseData(prev => ({
            ...prev,
            lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
        }));

        markAsChanged();
    };

    const updateLayout = async (layout: string) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        console.log(`[CourseDataManager] updateLayout START:`, { 
            lessonId, 
            newLayout: layout, 
            currentLayout: currentContent?.layoutType,
            hasCachedContent: !!currentContent,
            blocksCount: currentContent?.blocks?.length || 0
        });

        // Import the redistribute function
        const { redistributeBlocksForLayout } = await import('../utils/lesson-builder');

        // Update both cache and lesson object in one state update
        setCourseData(prev => {
            const oldLayoutType = currentContent?.layoutType || 'single';
            const currentBlocks = currentContent?.blocks || [];

            // Redistribute blocks to new layout slots
            const redistributedBlocks = redistributeBlocksForLayout(
                currentBlocks,
                oldLayoutType,
                layout
            );

            // Update lesson content cache with new layout and redistributed blocks
            const updatedContent = {
                ...currentContent,
                layoutType: layout,
                blocks: redistributedBlocks,
                metadata: currentContent?.metadata || {}
            };

            console.log(`[CourseDataManager] updateLayout - redistributed blocks:`, {
                oldLayout: oldLayoutType,
                newLayout: layout,
                oldBlocksCount: currentBlocks.length,
                newBlocksCount: redistributedBlocks.length
            });

            // Update lesson object in sections
            const updatedSections = prev.sections.map(section => ({
                ...section,
                lessons: section.lessons.map(lesson =>
                    String(lesson.id) === String(lessonId)
                        ? { ...lesson, layout_preset: layout }  // Fixed: use layout_preset
                        : lesson
                )
            }));

            console.log(`[CourseDataManager] updateLayout - state update complete`);

            return {
                ...prev,
                sections: updatedSections,
                lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
            };
        });

        console.log(`[CourseDataManager] updateLayout END: Layout updated to ${layout}`);

        // Mark as changed to trigger AutoSave
        markAsChanged();

        // Also call API to update immediately (don't wait for AutoSave)
        // If API fails, AutoSave will handle it later
        const lessonIdStr = String(lessonId);
        const isTempLesson = lessonIdStr.startsWith('temp_');
        if (!isTempLesson) {
            try {
                const response = await coursesApi.updateLesson(parseInt(lessonId), { layout_preset: layout });
                if (response.success) {
                    console.log(`[CourseDataManager] API update successful for lesson ${lessonId} layout`);
                } else {
                    console.warn(`[CourseDataManager] API update failed for lesson ${lessonId}, AutoSave will retry:`, response.error);
                }
            } catch (err: any) {
                console.warn('[CourseDataManager] Error updating lesson layout via API, AutoSave will retry:', err.message);
                // Don't throw - let AutoSave handle it
            }
        }
    };

    const updateMetadata = async (metadata: any) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        const updatedContent = currentContent
            ? { ...currentContent, metadata: { ...currentContent.metadata, ...metadata } }
            : { metadata };

        setCourseData(prev => ({
            ...prev,
            lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
        }));

        markAsChanged();
    };

    const submitCourseForReview = async () => {
        if (!courseData?.courseInfo?.id) {
            throw new Error('Course ID not found');
        }

        try {
            console.log('[CourseDataManager] Submitting course for review:', courseData.courseInfo.id);
            
            // Get instructor ID from localStorage or context
            const userStr = localStorage.getItem('User');
            if (!userStr) {
                throw new Error('User not authenticated');
            }
            
            const user = JSON.parse(userStr);
            const instructorId = user.id;

            // Call API to submit course for review
            const response = await coursesApi.submitForReview(courseData.courseInfo.id, instructorId);
            
            if (!response.success) {
                throw new Error(response.error || 'Failed to submit course for review');
            }

            // Update local course status
            setCourseData(prev => ({
                ...prev,
                courseInfo: {
                    ...prev.courseInfo!,
                    status: 'PENDING'
                }
            }));

            console.log('[CourseDataManager] Course submitted successfully');
        } catch (err: any) {
            console.error('[CourseDataManager] Error submitting course:', err);
            throw err; // Re-throw so caller can handle error
        }
    };

    const withdrawSubmission = async () => {
        if (!courseData?.courseInfo?.id) {
            throw new Error('Course ID not found');
        }

        try {
            console.log('[CourseDataManager] Withdrawing submission:', courseData.courseInfo.id);
            
            // Get instructor ID from localStorage or context
            const userStr = localStorage.getItem('User');
            if (!userStr) {
                throw new Error('User not authenticated');
            }
            
            const user = JSON.parse(userStr);
            const instructorId = user.id;

            // Call API to withdraw submission
            const response = await coursesApi.withdrawSubmission(courseData.courseInfo.id, instructorId);
            
            if (!response.success) {
                throw new Error(response.error || 'Failed to withdraw submission');
            }

            // Update local course status back to DRAFT
            setCourseData(prev => ({
                ...prev,
                courseInfo: {
                    ...prev.courseInfo!,
                    status: 'DRAFT'
                }
            }));

            console.log('[CourseDataManager] Submission withdrawn successfully');
        } catch (err: any) {
            console.error('[CourseDataManager] Error withdrawing submission:', err);
            throw err; // Re-throw so caller can handle error
        }
    };

    const addBlock = async (slotId: string, blockType: string, orderIndex: number) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        console.log('[CourseDataManager] addBlock called:', { slotId, blockType, orderIndex });

        const newBlock = {
            id: Date.now(), // temp ID
            type: blockType,
            slot_id: slotId,        // Fixed: use snake_case
            order_index: orderIndex, // Fixed: use snake_case
            content: {},
            settings: {},
            lesson_version_id: currentContent?.versionId || 0,
            created_at: new Date(),
            updated_at: new Date()
        };

        const updatedContent = currentContent
            ? { ...currentContent, blocks: [...currentContent.blocks, newBlock] }
            : { blocks: [newBlock], layoutType: 'single', metadata: {} };

        console.log('[CourseDataManager] addBlock - new block:', newBlock);
        console.log('[CourseDataManager] addBlock - updated blocks count:', updatedContent.blocks.length);

        setCourseData(prev => ({
            ...prev,
            lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
        }));

        markAsChanged();
    };

    const deleteBlock = async (blockId: number) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        if (!currentContent) return;

        const updatedContent = {
            ...currentContent,
            blocks: currentContent.blocks.filter((block: any) => block.id !== blockId)
        };

        setCourseData(prev => ({
            ...prev,
            lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
        }));

        markAsChanged();
    };

    const updateBlock = async (blockId: number, updates: any) => {
        if (!courseData?.activeLessonId) return;

        const lessonId = courseData.activeLessonId;
        const currentContent = courseData.lessonContentCache.get(lessonId);

        if (!currentContent) return;

        console.log('[CourseDataManager] updateBlock called:', { 
            blockId, 
            updates,
            hasContent: !!updates.content,
            hasSettings: !!updates.settings
        });

        const updatedContent = {
            ...currentContent,
            blocks: currentContent.blocks.map((block: any) => {
                if (block.id === blockId) {
                    const updatedBlock = { ...block, ...updates };
                    console.log('[CourseDataManager] Block updated:', {
                        blockId,
                        oldContent: block.content,
                        newContent: updatedBlock.content
                    });
                    return updatedBlock;
                }
                return block;
            })
        };

        setCourseData(prev => ({
            ...prev,
            lessonContentCache: new Map(prev.lessonContentCache).set(lessonId, updatedContent)
        }));

        markAsChanged();
    };

    const saveAll = async () => {
        return await performSave(false); // Save without success message
    };

    const handleManualSave = async () => {
        if (!courseData) return;

        try {
            await performSave(true); // Save with success message
        } catch (err: any) {
            console.error('[CourseDataManager] Error during manual save:', err);
        }
    };

    const refetch = async () => {
        await fetchCourseData();
    };

    return {
        courseData,
        isLoading,
        isSaving,
        error,
        hasChanges,
        fetchCourseData,
        selectLesson,
        markAsChanged,
        addSection,
        updateSection,
        deleteSection,
        addLesson,
        updateLesson,
        deleteLesson,
        reorderSections,
        updateBlocks,
        addBlock,
        deleteBlock,
        updateBlock,
        moveBlock,
        updateLayout,
        updateMetadata,
        submitCourseForReview,
        withdrawSubmission,
        saveAll,
        handleManualSave,
        refetch,
        activeLessonContent,
    };
};
