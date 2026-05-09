import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { coursesApi } from '../api/courses.api';
import { enrollmentsApi } from '../api/enrollments.api';
import { reviewsApi } from '../api/reviews.api';
import { revenueApi } from '../api/revenue.api';
import axiosInstance from '../api/axiosInstance';
import type { Enrollment, Review, Revenue, Section } from '../types/course-detail.types';


// SECTION 1: React Query Hooks (for CRUD operations)


export const useCourses = (params?: any) => {
  return useQuery({
    queryKey: ['courses', params],
    queryFn: async () => {
      const response = await coursesApi.getAll(params);
      return response;
    },
  });
};

export const useCourseCatalog = () => {
  return useQuery({
    queryKey: ['courses', 'catalog'],
    queryFn: async () => {
      const response = await coursesApi.getCatalog();
      return response;
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: coursesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => coursesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};


// SECTION 2: Course Detail Hooks (for viewing course details)


export const useCourseWithSections = (courseId: number) => {
    const [courseData, setCourseData] = useState<any>(null);
    const [sectionsData, setSectionsData] = useState<Section[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchCourseDetail = useCallback(async () => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const [courseResponse, sectionsResponse] = await Promise.all([
                coursesApi.getById(courseId),
                coursesApi.getSections(courseId)
            ]);

            if (!courseResponse.success) {
                throw new Error(courseResponse.error || 'Failed to fetch course');
            }

            if (!sectionsResponse.success) {
                throw new Error(sectionsResponse.error || 'Failed to fetch sections');
            }

            setCourseData(courseResponse.data);
            setSectionsData(sectionsResponse.data || []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch course detail');
            console.error('[useCourseWithSections] Error:', err);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchCourseDetail();
    }, [fetchCourseDetail]);

    return { 
        data: courseData, 
        sections: sectionsData, 
        loading, 
        error, 
        refetch: fetchCourseDetail 
    };
};

export const useCourse = (courseId: number) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchCourse = useCallback(async () => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await coursesApi.getById(courseId);
            if (!response.success) {
                throw new Error(response.error || 'Failed to fetch course');
            }
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch course');
            console.error('[useCourse] Error:', err);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchCourse();
    }, [fetchCourse]);

    return { data, loading, error, refetch: fetchCourse };
};

export const useCourseSections = (courseId: number) => {
    const [data, setData] = useState<Section[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSections = useCallback(async () => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const sectionsResponse = await coursesApi.getSections(courseId);
            if (!sectionsResponse.success) {
                throw new Error(sectionsResponse.error || 'Failed to fetch sections');
            }

            setData(sectionsResponse.data || []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch sections');
            console.error('[useCourseSections] Error:', err);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchSections();
    }, [fetchSections]);

    return { data, loading, error, refetch: fetchSections };
};


// SECTION 3: Course Related Data Hooks (Auto-fetch on mount)


export const useCourseEnrollments = (courseId: number) => {
    const [data, setData] = useState<Enrollment[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchEnrollments = useCallback(async () => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await enrollmentsApi.getCourseEnrollments(courseId);
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu học viên');
            console.error('[useCourseEnrollments] Error:', err);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchEnrollments();
    }, [fetchEnrollments]);

    return { data, loading, error, refetch: fetchEnrollments };
};

export const useCourseReviews = (courseId: number) => {
    const [data, setData] = useState<Review[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchReviews = useCallback(async () => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await reviewsApi.getCourseReviews(courseId);
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu đánh giá');
            console.error('[useCourseReviews] Error:', err);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchReviews();
    }, [fetchReviews]);

    return { data, loading, error, refetch: fetchReviews };
};

export const useCourseRevenue = (courseId: number) => {
    const [data, setData] = useState<Revenue[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchRevenue = useCallback(async () => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await revenueApi.getCourseRevenue(courseId);
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu doanh thu');
            console.error('[useCourseRevenue] Error:', err);
        } finally {
            setLoading(false);
        }
    }, [courseId]);

    useEffect(() => {
        fetchRevenue();
    }, [fetchRevenue]);

    return { data, loading, error, refetch: fetchRevenue };
};


// SECTION 4: Lazy Loading Hooks (Manual fetch control)


export const useLazyCourseEnrollments = () => {
    const [data, setData] = useState<Enrollment[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchEnrollments = useCallback(async (courseId: number) => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await enrollmentsApi.getCourseEnrollments(courseId);
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu học viên');
            console.error('[useLazyCourseEnrollments] Error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, fetchEnrollments };
};

export const useLazyCourseReviews = () => {
    const [data, setData] = useState<Review[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchReviews = useCallback(async (courseId: number) => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await reviewsApi.getCourseReviews(courseId);
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu đánh giá');
            console.error('[useLazyCourseReviews] Error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, fetchReviews };
};

export const useLazyCourseRevenue = () => {
    const [data, setData] = useState<Revenue[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchRevenue = useCallback(async (courseId: number) => {
        if (!courseId) return;

        setLoading(true);
        setError(null);
        try {
            const response = await revenueApi.getCourseRevenue(courseId);
            setData(response.data);
        } catch (err: any) {
            setError(err.message || 'Không thể tải dữ liệu doanh thu');
            console.error('[useLazyCourseRevenue] Error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, fetchRevenue };
};


// SECTION 5: Course Update Hook (Complex update logic with image uploads)


// Utility functions for image processing
const extractBase64Images = (html: string): string[] => {
    const base64Regex = /data:image\/[a-zA-Z+]+;base64,[^"'\s]+/g;
    const matches = html.match(base64Regex);
    return matches || [];
};

const replaceBase64WithUrl = (html: string, base64: string, url: string): string => {
    return html.replace(base64, url);
};

interface UseCourseUpdateOptions {
    courseId: number;
    onSuccess?: () => void;
}

export const useCourseUpdate = ({ courseId, onSuccess }: UseCourseUpdateOptions) => {
    const [isSaving, setIsSaving] = useState(false);
    const [isUploadingThumbnail, setIsUploadingThumbnail] = useState(false);

    const uploadThumbnail = useCallback(async (file: File, oldThumbnailUrl?: string) => {
        setIsUploadingThumbnail(true);
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('entity', 'courses');
            formData.append('purpose', 'thumbnails');
            formData.append('entityId', courseId.toString());
            if (oldThumbnailUrl) {
                formData.append('oldThumbnailUrl', oldThumbnailUrl);
            }

            const response = await axiosInstance.post('/api/upload/update-image', formData);

            if (response.data.success) {
                return response.data.data?.url || response.data.file?.url;
            } else {
                throw new Error(response.data.message || 'Upload failed');
            }
        } finally {
            setIsUploadingThumbnail(false);
        }
    }, [courseId]);

    const uploadBase64Images = useCallback(async (description: string) => {
        const base64Images = extractBase64Images(description);
        
        if (base64Images.length === 0) {
            return description;
        }

        toast.loading(`Đang tải ${base64Images.length} ảnh lên server...`, { id: 'upload-images' });

        try {
            const uploadPromises = base64Images.map(async (base64) => {
                const response = await axiosInstance.post('/api/upload/base64-image', {
                    base64,
                    entity: 'courses',
                    purpose: 'description_images',
                    entityId: courseId
                });

                if (!response.data.success) {
                    throw new Error('Failed to upload image');
                }

                return { 
                    base64, 
                    url: response.data.data?.url || response.data.file?.url 
                };
            });

            const uploadedImages = await Promise.all(uploadPromises);

            let finalDescription = description;
            uploadedImages.forEach(({ base64, url }) => {
                finalDescription = replaceBase64WithUrl(finalDescription, base64, url);
            });

            toast.success('Đã tải tất cả ảnh lên server!', { id: 'upload-images' });
            return finalDescription;
        } catch (error: any) {
            toast.error('Có lỗi xảy ra khi tải ảnh. Vui lòng thử lại.', { id: 'upload-images' });
            throw error;
        }
    }, [courseId]);

    const saveCourse = useCallback(async (courseData: any, thumbnailFile?: File | null) => {
        setIsSaving(true);
        try {
            let thumbnailUrl = courseData.thumbnail_url;

            // Step 1: Upload thumbnail if provided
            if (thumbnailFile) {
                try {
                    thumbnailUrl = await uploadThumbnail(thumbnailFile, courseData.thumbnail_url);
                } catch (uploadError: any) {
                    toast.error('Có lỗi xảy ra khi tải ảnh thumbnail.');
                    throw uploadError;
                }
            }

            // Step 2: Process description - upload base64 images
            let finalDescription = courseData.description || '';
            try {
                finalDescription = await uploadBase64Images(finalDescription);
            } catch (uploadError) {
                throw uploadError;
            }

            // Step 3: Validate required fields
            if (!courseData.title || courseData.title.trim() === '') {
                toast.error('Tiêu đề khóa học không được để trống');
                throw new Error('Title is required');
            }

            // Step 4: Save course data
            const savePayload = {
                id: courseId,
                title: courseData.title,
                short_description: courseData.short_description,
                description: finalDescription,
                category_id: courseData.category_id || undefined,
                level: courseData.level,
                language: courseData.language || 'Vietnamese',
                price: Number(courseData.price) || 0,
                discount_price: Number(courseData.discount_price) || 0,
                thumbnail_url: thumbnailUrl,
                what_you_will_learn: courseData.what_you_will_learn,
                requirements: courseData.requirements,
            };

            const response = await axiosInstance.put(`/api/courses/${courseId}`, savePayload);

            if (response.data.success) {
                toast.success('Đã lưu thông tin khóa học thành công!');
                onSuccess?.();
                return { success: true, thumbnailUrl };
            } else {
                toast.error(`Không thể lưu thay đổi: ${response.data.message || 'Unknown error'}`);
                throw new Error(response.data.message || 'Save failed');
            }
        } catch (error: any) {
            if (!error.message?.includes('thumbnail') && !error.message?.includes('image')) {
                toast.error('Có lỗi xảy ra khi lưu khóa học');
            }
            throw error;
        } finally {
            setIsSaving(false);
        }
    }, [courseId, uploadThumbnail, uploadBase64Images, onSuccess]);

    return {
        saveCourse,
        isSaving,
        isUploadingThumbnail
    };
};
