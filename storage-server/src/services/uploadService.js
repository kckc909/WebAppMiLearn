import path from 'path';
import fs from 'fs';
import config from '../config/index.js';
import { FILE_STRUCTURE } from '../config/fileStructure.js';
import {
    isValidFileType,
    getFileCategory,
    generateFileName
} from '../utils/fileHelpers.js';

/**
 * Upload single file
 * @param {Object} file - File object from multer
 * @param {string} entity - Entity type: 'users', 'courses', 'lessons', 'exams', 'badges', 'announcements', 'system', 'others'
 * @param {string} purpose - Purpose within entity: 'avatars', 'thumbnails', 'videos', etc.
 * @param {string} entityId - Entity ID for subdirectory (optional for system/others)
 */
export const uploadSingleFile = async (file, entity = 'others', purpose = 'files', entityId = null) => {
    // Validate file type
    if (!isValidFileType(file.name)) {
        throw new Error('Invalid file type');
    }

    const category = getFileCategory(file.name);

    // Validate entity exists in structure
    if (!FILE_STRUCTURE[entity]) {
        throw new Error(`Invalid entity '${entity}'`);
    }

    // Validate purpose exists in entity
    if (!FILE_STRUCTURE[entity][purpose]) {
        throw new Error(`Invalid purpose '${purpose}' for entity '${entity}'`);
    }

    const fileName = generateFileName(file.name);
    const baseRelativePath = FILE_STRUCTURE[entity][purpose];

    // Add entity_id subdirectory if provided (except for system/others)
    let relativePath = baseRelativePath;
    if (entityId && entity !== 'system' && entity !== 'others') {
        relativePath = path.join(baseRelativePath, entityId.toString());
    }

    // Normalize path separators to use forward slashes
    relativePath = relativePath.replace(/\\/g, '/');

    const uploadDir = path.join(config.uploadDir, relativePath);
    const uploadPath = path.join(uploadDir, fileName);

    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Move file
    await file.mv(uploadPath);

    // Return relative path instead of full URL
    const fileUrl = `${relativePath}/${fileName}`;

    return {
        originalName: file.name,
        fileName: fileName,
        category: category,
        entity: entity,
        purpose: purpose,
        entityId: entityId,
        path: relativePath,
        size: file.size,
        url: fileUrl,
        uploadedAt: new Date().toISOString()
    };
};

/**
 * Upload multiple files
 */
export const uploadMultipleFiles = async (files, entity = 'others', purpose = 'files', entityId = null) => {
    const fileArray = Array.isArray(files) ? files : [files];
    const uploadedFiles = [];
    const errors = [];

    for (const file of fileArray) {
        try {
            const result = await uploadSingleFile(file, entity, purpose, entityId);
            uploadedFiles.push(result);
        } catch (error) {
            errors.push({
                file: file.name,
                error: error.message
            });
        }
    }

    return { uploadedFiles, errors };
};

export default {
    uploadSingleFile,
    uploadMultipleFiles
};
