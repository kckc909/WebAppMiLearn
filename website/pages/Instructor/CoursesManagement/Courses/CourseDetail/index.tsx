/**
 * Course Detail Page - Instructor Course Management
 * Manages course information, curriculum, students, reviews, and revenue
 */

import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

// API imports
import { coursesApi } from '../../../../../api/courses.api';

// Utility imports
import { getStorageUrl } from '@/utils/storageUrl';

// Type imports
import { TabType, CourseState } from '@/types/course-detail.types';

// Hook imports
import {
    useCourse,
    useCourseSections,
    useLazyCourseEnrollments,
    useLazyCourseReviews,
    useLazyCourseRevenue,
    useCourseUpdate
} from '../../../../../hooks/useCourse';

// Component imports
import { CourseHeader } from './components/CourseHeader';
import { CourseAlerts } from './components/CourseAlerts';
import { TabNavigation } from './components/TabNavigation';
import { OverviewTab } from './components/OverviewTab';
import { CurriculumTab } from './components/CurriculumTab';
import { StudentsTab } from './components/StudentsTab';
import { ReviewsTab } from './components/ReviewsTab';
import { RevenueTab } from './components/RevenueTab';
import { Course } from '../../../../../types/course-detail.types'

// Utility functions
const useCourseDetailState = (courseData: Course | null, thumbnailFile: File | null) => {
    const [course, setCourse] = useState<CourseState>({
        title: '',
        description: '',
        short_description: '',
        category_id: null,
        level: 'ALL_LEVELS',
        language: 'Vietnamese',
        price: 0,
        discount_price: 0,
        thumbnail_url: '',
        what_you_will_learn: [],
        requirements: [],
    });
    const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

    useEffect(() => {
        if (courseData) {
            setCourse({
                title: courseData.title,
                description: courseData.description || '',
                short_description: courseData.short_description || '',
                category_id: courseData.category_id,
                level: courseData.level,
                language: courseData.language,
                price: courseData.price,
                discount_price: courseData.discount_price || 0,
                thumbnail_url: courseData.thumbnail_url || '',
                what_you_will_learn: Array.isArray(courseData.what_you_will_learn) ? courseData.what_you_will_learn : [],
                requirements: Array.isArray(courseData.requirements) ? courseData.requirements : [],
            });

            if (!thumbnailFile && courseData.thumbnail_url) {
                setThumbnailPreview(getStorageUrl(courseData.thumbnail_url));
            }
        }
    }, [courseData, thumbnailFile]);

    return { course, setCourse, thumbnailPreview, setThumbnailPreview };
};

const CourseDetailPage: React.FC = () => {
    const { courseId } = useParams<{ courseId: string }>();

    // State management
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
    const [activeTab, setActiveTab] = useState<TabType>('overview');
    const [expandedSections, setExpandedSections] = useState<number[]>([]);

    // Custom hooks
    const { data: courseData, loading, error, refetch } = useCourse(Number(courseId));
    const {
        data: curriculumData,
        loading: curriculumLoading,
        error: curriculumError,
        refetch: refetchCurriculum
    } = useCourseSections(Number(courseId!));

    // Course state management
    const { course, setCourse, thumbnailPreview, setThumbnailPreview } = useCourseDetailState(courseData, thumbnailFile);

    // Course update hook
    const { saveCourse, isSaving, isUploadingThumbnail } = useCourseUpdate({
        courseId: Number(courseId),
        onSuccess: () => {
            setThumbnailFile(null);
            if (thumbnailPreview && thumbnailPreview.startsWith('blob:')) {
                URL.revokeObjectURL(thumbnailPreview);
            }
            refetch();
        }
    });

    // Lazy hooks for tab data
    const {
        data: enrollmentsData,
        loading: enrollmentsLoading,
        error: enrollmentsError,
        fetchEnrollments
    } = useLazyCourseEnrollments();

    const {
        data: reviewsData,
        loading: reviewsLoading,
        error: reviewsError,
        fetchReviews
    } = useLazyCourseReviews();

    const {
        data: revenueData,
        loading: revenueLoading,
        error: revenueError,
        fetchRevenue
    } = useLazyCourseRevenue();

    // Effects
    useEffect(() => {
        if (activeTab === 'students' && enrollmentsData.length === 0 && !enrollmentsLoading && courseId) {
            fetchEnrollments(Number(courseId));
        } else if (activeTab === 'reviews' && reviewsData.length === 0 && !reviewsLoading && courseId) {
            fetchReviews(Number(courseId));
        } else if (activeTab === 'revenue' && revenueData.length === 0 && !revenueLoading && courseId) {
            fetchRevenue(Number(courseId));
        }
    }, [activeTab, enrollmentsData.length, enrollmentsLoading, reviewsData.length, reviewsLoading, revenueData.length, revenueLoading, fetchEnrollments, fetchReviews, fetchRevenue, courseId]);

    // Event handlers
    const handleSave = useCallback(async () => {
        if (!courseId) return;

        try {
            const result = await saveCourse(course, thumbnailFile);
            if (result?.success && result.thumbnailUrl) {
                setCourse({ ...course, thumbnail_url: result.thumbnailUrl });
                setThumbnailPreview(getStorageUrl(result.thumbnailUrl));
            }
        } catch (error) {
            // Error already handled in hook
        }
    }, [course, courseId, thumbnailFile, saveCourse, setCourse, setThumbnailPreview]);

    // Wrapper functions for tab components
    const handleFetchEnrollments = useCallback(() => {
        if (courseId) fetchEnrollments(Number(courseId));
    }, [courseId, fetchEnrollments]);

    const handleFetchReviews = useCallback(() => {
        if (courseId) fetchReviews(Number(courseId));
    }, [courseId, fetchReviews]);

    const handleFetchRevenue = useCallback(() => {
        if (courseId) fetchRevenue(Number(courseId));
    }, [courseId, fetchRevenue]);

    const handlePreview = useCallback(() => {
        if (courseId) {
            window.open(`/courses/${courseId}`, '_blank');
        }
    }, [courseId]);

    const handleThumbnailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            toast.error('Vui lòng chọn file ảnh');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error('Kích thước ảnh không được vượt quá 5MB');
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setThumbnailFile(file);
        setThumbnailPreview(previewUrl);
        toast.success('Đã chọn ảnh. Nhấn "Lưu thay đổi" để cập nhật.');
    }, []);

    const handleRemoveThumbnail = useCallback(() => {
        if (thumbnailPreview && thumbnailPreview.startsWith('blob:')) {
            URL.revokeObjectURL(thumbnailPreview);
        }
        setThumbnailFile(null);
        setThumbnailPreview(null);
        setCourse({ ...course, thumbnail_url: '' });
    }, [course, thumbnailPreview]);

    // Loading states
    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <span className="ml-2">Đang tải...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="m-10 text-red-500 text-center">
                <p className="text-lg font-semibold">Lỗi: {error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                    Thử lại
                </button>
            </div>
        );
    }

    if (!courseData) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-500">
                Không tìm thấy khóa học
            </div>
        );
    }

    const isDisabled = courseData.status === 'PENDING';

    return (
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
            <CourseHeader
                course={course}
                courseId={courseId!}
                isSaving={isSaving}
                isDisabled={isDisabled}
                curriculumData={curriculumData}
                onSave={handleSave}
                onPreview={handlePreview}
                onRefetch={refetch}
            />

            <CourseAlerts course={courseData} />

            <TabNavigation
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                curriculumCount={curriculumData?.length || 0}
                enrollmentsCount={enrollmentsData.length}
                reviewsCount={reviewsData.length}
                revenueCount={revenueData.length}
            />

            {activeTab === 'overview' && (
                <OverviewTab
                    course={course}
                    setCourse={setCourse}
                    isDisabled={isDisabled}
                    thumbnailPreview={thumbnailPreview}
                    thumbnailFile={thumbnailFile}
                    onThumbnailChange={handleThumbnailChange}
                    onRemoveThumbnail={handleRemoveThumbnail}
                    courseId={courseId!}
                />
            )}

            {activeTab === 'curriculum' && (
                <CurriculumTab
                    courseId={courseId!}
                    curriculumData={curriculumData}
                    curriculumLoading={curriculumLoading}
                    curriculumError={curriculumError}
                    expandedSections={expandedSections}
                    setExpandedSections={setExpandedSections}
                    refetchCurriculum={refetchCurriculum}
                />
            )}

            {activeTab === 'students' && (
                <StudentsTab
                    courseId={courseId!}
                    enrollmentsData={enrollmentsData}
                    enrollmentsLoading={enrollmentsLoading}
                    enrollmentsError={enrollmentsError}
                    fetchEnrollments={handleFetchEnrollments}
                />
            )}

            {activeTab === 'reviews' && (
                <ReviewsTab
                    courseId={courseId!}
                    reviewsData={reviewsData}
                    reviewsLoading={reviewsLoading}
                    reviewsError={reviewsError}
                    fetchReviews={handleFetchReviews}
                />
            )}

            {activeTab === 'revenue' && (
                <RevenueTab
                    courseId={courseId!}
                    revenueData={revenueData}
                    revenueLoading={revenueLoading}
                    revenueError={revenueError}
                    fetchRevenue={handleFetchRevenue}
                />
            )}
        </div>
    );
};

export default CourseDetailPage;
