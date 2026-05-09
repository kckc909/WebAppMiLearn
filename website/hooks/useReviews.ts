import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewsApi } from '../api/reviews.api';

// Get reviews for a course
export const useCourseReviews = (courseId: number | undefined) => {
  return useQuery({
    queryKey: ['reviews', 'course', courseId],
    queryFn: async () => {
      if (!courseId) return [];
      const response = await reviewsApi.getCourseReviews(courseId);
      return response.data || [];
    },
    enabled: !!courseId,
  });
};

// Submit review mutation
export const useSubmitReview = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: {
      course_id: number;
      user_id: number;
      rating: number;
      comment: string;
    }) => {
      const response = await reviewsApi.create({
        course_id: data.course_id,
        user_id: data.user_id,
        rating: data.rating,
        comment: data.comment,
      });
      
      if (!response.success) {
        throw new Error(response.error || 'Failed to submit review');
      }
      
      return response.data;
    },
    onSuccess: (_, variables) => {
      // Invalidate reviews queries
      queryClient.invalidateQueries({ queryKey: ['reviews', 'course', variables.course_id] });
      // Also invalidate course data to update average rating
      queryClient.invalidateQueries({ queryKey: ['courses', variables.course_id] });
    },
  });
};

// Update review mutation
export const useUpdateReview = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: {
      id: number;
      course_id: number;
      rating: number;
      comment: string;
    }) => {
      const response = await reviewsApi.update(data.id, {
        rating: data.rating,
        comment: data.comment,
      });
      
      if (!response.success) {
        throw new Error(response.error || 'Failed to update review');
      }
      
      return response.data;
    },
    onSuccess: (_, variables) => {
      // Invalidate reviews queries
      queryClient.invalidateQueries({ queryKey: ['reviews', 'course', variables.course_id] });
      // Also invalidate course data to update average rating
      queryClient.invalidateQueries({ queryKey: ['courses', variables.course_id] });
    },
  });
};
