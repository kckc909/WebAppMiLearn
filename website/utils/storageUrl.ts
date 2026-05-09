// Storage Server URL configuration
const STORAGE_URL = (import.meta as any).env?.VITE_STORAGE_URL || 'http://localhost:5000';

/**
 * Get full URL from relative path
 * @param relativePath - Relative path from storage server (e.g., "courses/thumbnails/2/file.png")
 * @returns Full URL (e.g., "http://localhost:5000/files/courses/thumbnails/2/file.png")
 */
export const getStorageUrl = (relativePath: string | null | undefined): string => {
    if (!relativePath) return '';
    
    // If it's already a full URL, return as is
    if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
        return relativePath;
    }
    
    // If it's a blob URL (for preview), return as is
    if (relativePath.startsWith('blob:')) {
        return relativePath;
    }
    
    // Otherwise, combine with storage URL
    return `${STORAGE_URL}/files/${relativePath}`;
};

export default getStorageUrl;
