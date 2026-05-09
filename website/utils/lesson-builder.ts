// Lesson Builder Layout Types and Utilities

export interface LayoutSlot {
    id: string;
    region: string;
    order_index: number;
}

export interface Layout {
    node_type: string;
    slots: LayoutSlot[];
}

export interface LessonTemplate {
    title: string;
    layout: string;
    content: Record<string, any[]>;
}

// Helper function to generate layout object from layout type
export function getLayoutFromType(layoutType: string): Layout {
    const layouts: Record<string, Layout> = {
        'single': {
            node_type: 'single',
            slots: [{ id: 'main', region: 'main', order_index: 0 }]
        },
        'split': {
            node_type: 'split',
            slots: [
                { id: 'left', region: 'left', order_index: 0 },
                { id: 'right', region: 'right', order_index: 1 }
            ]
        },
        'sidebar-left': {
            node_type: 'sidebar-left',
            slots: [
                { id: 'nav', region: 'sidebar', order_index: 0 },
                { id: 'main', region: 'main', order_index: 1 }
            ]
        },
        'sidebar-right': {
            node_type: 'sidebar-right',
            slots: [
                { id: 'main', region: 'main', order_index: 0 },
                { id: 'sidebar', region: 'sidebar', order_index: 1 }
            ]
        },
        'grid': {
            node_type: 'grid',
            slots: [
                { id: 'grid-1', region: 'grid-1', order_index: 0 },
                { id: 'grid-2', region: 'grid-2', order_index: 1 },
                { id: 'grid-3', region: 'grid-3', order_index: 2 },
                { id: 'grid-4', region: 'grid-4', order_index: 3 }
            ]
        },
        'stacked': {
            node_type: 'stacked',
            slots: [
                { id: 'hero', region: 'hero', order_index: 0 },
                { id: 'content', region: 'content', order_index: 1 }
            ]
        },
        'focus': {
            node_type: 'focus',
            slots: [{ id: 'center', region: 'center', order_index: 0 }]
        }
    };

    return layouts[layoutType] || layouts['single'];
}

// Default templates
export const getDefaultTemplates = (): Record<string, LessonTemplate> => ({
    'basic-video': {
        title: 'Video Lesson',
        layout: 'single',
        content: { main: [{ type: 'video' }, { type: 'text' }] }
    },
    'quiz-practice': {
        title: 'Quiz + Practice',
        layout: 'split',
        content: { left: [{ type: 'text' }], right: [{ type: 'quiz' }, { type: 'practice' }] }
    },
    'text-only': {
        title: 'Text Only',
        layout: 'single',
        content: { main: [{ type: 'text' }] }
    },
    'video-text': {
        title: 'Video + Text',
        layout: 'split',
        content: { left: [{ type: 'video' }], right: [{ type: 'text' }] }
    }
});

// Block type utilities
export const BLOCK_TYPES = {
    TEXT: 'text',
    VIDEO: 'video',
    IMAGE: 'image',
    QUIZ: 'quiz',
    PRACTICE: 'practice',
    HEADING: 'heading',
    PARAGRAPH: 'paragraph',
    LIST: 'list',
    CODE: 'code',
    DIVIDER: 'divider',
    BUTTON: 'button',
    EMBED: 'embed'
} as const;

export type BlockType = typeof BLOCK_TYPES[keyof typeof BLOCK_TYPES];

// Layout type utilities
export const LAYOUT_TYPES = {
    SINGLE: 'single',
    SPLIT: 'split',
    SIDEBAR_LEFT: 'sidebar-left',
    SIDEBAR_RIGHT: 'sidebar-right',
    GRID: 'grid',
    STACKED: 'stacked',
    FOCUS: 'focus'
} as const;

export type LayoutType = typeof LAYOUT_TYPES[keyof typeof LAYOUT_TYPES];

/**
 * Redistribute blocks when layout changes
 * Intelligently moves blocks from old slots to new slots
 */
export function redistributeBlocksForLayout(
    blocks: any[],
    oldLayoutType: string,
    newLayoutType: string
): any[] {
    if (!blocks || blocks.length === 0) return [];

    const oldLayout = getLayoutFromType(oldLayoutType);
    const newLayout = getLayoutFromType(newLayoutType);

    console.log('[redistributeBlocks]', {
        oldLayoutType,
        newLayoutType,
        blocksCount: blocks.length,
        oldSlots: oldLayout.slots.map(s => s.id),
        newSlots: newLayout.slots.map(s => s.id)
    });

    // Group blocks by their current slot
    const blocksBySlot = new Map<string, any[]>();
    blocks.forEach(block => {
        const slotId = block.slot_id || 'main';
        if (!blocksBySlot.has(slotId)) {
            blocksBySlot.set(slotId, []);
        }
        blocksBySlot.get(slotId)!.push(block);
    });

    // Collect all blocks in order
    const allBlocks = blocks.sort((a, b) => {
        // Sort by slot order first, then by block order within slot
        const slotA = oldLayout.slots.find(s => s.id === a.slot_id);
        const slotB = oldLayout.slots.find(s => s.id === b.slot_id);
        const slotOrderA = slotA?.order_index ?? 999;
        const slotOrderB = slotB?.order_index ?? 999;
        
        if (slotOrderA !== slotOrderB) {
            return slotOrderA - slotOrderB;
        }
        return (a.order_index || 0) - (b.order_index || 0);
    });

    // Redistribute blocks to new slots
    const newSlots = newLayout.slots;
    const redistributed: any[] = [];

    if (newSlots.length === 1) {
        // Single slot layout - put all blocks in that slot
        const targetSlot = newSlots[0].id;
        allBlocks.forEach((block, index) => {
            redistributed.push({
                ...block,
                slot_id: targetSlot,
                order_index: index
            });
        });
    } else if (newSlots.length === 2) {
        // Two slots - split blocks evenly
        const midPoint = Math.ceil(allBlocks.length / 2);
        const leftSlot = newSlots[0].id;
        const rightSlot = newSlots[1].id;

        allBlocks.forEach((block, index) => {
            if (index < midPoint) {
                redistributed.push({
                    ...block,
                    slot_id: leftSlot,
                    order_index: index
                });
            } else {
                redistributed.push({
                    ...block,
                    slot_id: rightSlot,
                    order_index: index - midPoint
                });
            }
        });
    } else if (newSlots.length === 4) {
        // Grid layout - distribute blocks across 4 slots
        allBlocks.forEach((block, index) => {
            const slotIndex = index % 4;
            const targetSlot = newSlots[slotIndex].id;
            const orderInSlot = Math.floor(index / 4);
            
            redistributed.push({
                ...block,
                slot_id: targetSlot,
                order_index: orderInSlot
            });
        });
    } else {
        // Other layouts - distribute evenly across available slots
        const blocksPerSlot = Math.ceil(allBlocks.length / newSlots.length);
        
        allBlocks.forEach((block, index) => {
            const slotIndex = Math.floor(index / blocksPerSlot);
            const targetSlot = newSlots[Math.min(slotIndex, newSlots.length - 1)].id;
            const orderInSlot = index % blocksPerSlot;
            
            redistributed.push({
                ...block,
                slot_id: targetSlot,
                order_index: orderInSlot
            });
        });
    }

    console.log('[redistributeBlocks] Result:', {
        redistributedCount: redistributed.length,
        slotDistribution: redistributed.reduce((acc, block) => {
            acc[block.slot_id] = (acc[block.slot_id] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    });

    return redistributed;
}
