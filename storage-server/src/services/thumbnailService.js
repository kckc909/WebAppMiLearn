import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import config from '../config/index.js';
import { getFileExtension } from '../utils/fileHelpers.js';

/**
 * Create thumbnail for image
 * @param {string} imagePath - Full path to original image
 * @param {string} fileName - Generated filename
 * @param {string} relativePath - Relative path where original file is stored
 * @returns {Promise<string|null>} - Thumbnail relative path or null if failed
 */
export const createThumbnail = async (imagePath, fileName, relativePath) => {
    try {
        const ext = getFileExtension(fileName);
        
        // Skip SVG files
        if (ext === 'svg') {
            return null;
        }
        
        // Create thumbnail in a 'thumbnails' subdirectory
        // For example: courses/thumbnails/2/file.png -> courses/thumbnails/2/thumbnails/file.png
        const thumbnailDir = path.join(config.uploadDir, relativePath, 'thumbnails');
        const thumbnailPath = path.join(thumbnailDir, fileName);
        
        // Create thumbnails directory if it doesn't exist
        if (!fs.existsSync(thumbnailDir)) {
            fs.mkdirSync(thumbnailDir, { recursive: true });
        }
        
        // Check if input and output are the same
        if (path.resolve(imagePath) === path.resolve(thumbnailPath)) {
            console.warn('Thumbnail creation skipped: input and output paths are the same');
            return null;
        }
        
        await sharp(imagePath)
            .resize(300, 300, { 
                fit: 'inside', 
                withoutEnlargement: true 
            })
            .jpeg({ quality: 80 })
            .toFile(thumbnailPath);
        
        // Return relative path for thumbnail
        return `${relativePath}/thumbnails/${fileName}`;
    } catch (error) {
        console.warn('Thumbnail creation failed:', error.message);
        return null;
    }
};

export default { createThumbnail };
