import { useState } from 'react';

export const useLessonBuilder = ({ lessonId, autoLoad }: { lessonId: number; autoLoad: boolean }) => {
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    // Mock methods for block operations (TODO: Implement real API calls)
    const updateMetadata = async (metadata: any) => {
        setHasUnsavedChanges(true);
    };

    const updateBlock = async (blockId: number, updates: any) => {
        setHasUnsavedChanges(true);
    };

    const addBlock = async (slotId: string, blockType: string, orderIndex: number) => {
        setHasUnsavedChanges(true);
    };

    const deleteBlock = async (blockId: number) => {
        setHasUnsavedChanges(true);
    };

    const moveBlock = async (blockId: number, targetSlotId: string, targetOrder: number) => {
        setHasUnsavedChanges(true);
    };

    const updateLayout = async (layout: string) => {
        setHasUnsavedChanges(true);
    };

    const publishDraft = async () => {
        // Mock publish
    };

    const markAsChanged = () => {
        setHasUnsavedChanges(true);
    };

    const markAsSaved = () => {
        setHasUnsavedChanges(false);
    };

    return {
        data: null,
        updateMetadata,
        updateBlock,
        addBlock,
        deleteBlock,
        moveBlock,
        updateLayout,
        publishDraft,
        isDraft: true,
        hasUnsavedChanges,
        markAsChanged,
        markAsSaved
    };
};
