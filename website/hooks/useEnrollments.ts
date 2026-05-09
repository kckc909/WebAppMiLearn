import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollmentsApi } from '../api';

export const useEnrollments = (params?: { student_id?: number; course_id?: number }) => {
  return useQuery({
    queryKey: ['enrollments', params],
    queryFn: () => enrollmentsApi.getAll(params),
  });
};

export const useMyEnrollments = (studentId: number) => {
  return useQuery({
    queryKey: ['enrollments', 'my', studentId],
    queryFn: () => enrollmentsApi.getMyEnrollments(studentId),
  });
};

export const useCourseEnrollments = (courseId: number) => {
  return useQuery({
    queryKey: ['enrollments', 'course', courseId],
    queryFn: () => enrollmentsApi.getCourseEnrollments(courseId),
  });
};

export const useEnroll = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: enrollmentsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] });
    },
  });
};

// Check enrollment status
export const useCheckEnrollment = (courseId: number | undefined, userId: number | undefined) => {
  return useQuery({
    queryKey: ['enrollments', 'check', courseId, userId],
    queryFn: async () => {
      if (!courseId || !userId) {
        return {
          is_enrolled: false,
          progress: 0,
          completed_lessons: 0,
          total_lessons: 0
        };
      }
      const response = await enrollmentsApi.checkEnrollment(courseId, userId);
      return response.data || {
        is_enrolled: false,
        progress: 0,
        completed_lessons: 0,
        total_lessons: 0
      };
    },
    enabled: !!courseId && !!userId,
  });
};

// Mark lesson as complete
export const useMarkLessonComplete = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ lessonId, userId, courseId }: { lessonId: number; userId: number; courseId: number }) =>
      enrollmentsApi.markLessonComplete(lessonId, userId, courseId),
    onSuccess: (data, variables) => {
      // Invalidate enrollment queries to refresh progress
      queryClient.invalidateQueries({ queryKey: ['enrollments', 'check', variables.courseId, variables.userId] });
      queryClient.invalidateQueries({ queryKey: ['enrollments', 'my', variables.userId] });
    },
  });
};
