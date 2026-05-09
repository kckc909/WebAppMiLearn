import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '../api';

export const useCourseAnalytics = (courseId: number) => {
  return useQuery({
    queryKey: ['analytics', 'course', courseId],
    queryFn: () => analyticsApi.getCourseAnalytics(courseId),
  });
};
