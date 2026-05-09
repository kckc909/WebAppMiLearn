import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { lessonsApi } from '../api';

export const useLessons = (params?: { course_id?: number; section_id?: number }) => {
  return useQuery({
    queryKey: ['lessons', params],
    queryFn: () => lessonsApi.getAll(params),
  });
};

export const useLessonsBySection = (sectionId: number) => {
  return useQuery({
    queryKey: ['lessons', 'section', sectionId],
    queryFn: () => lessonsApi.getBySectionId(sectionId),
  });
};

// Get lesson by ID with content and blocks
export const useLesson = (lessonId: number | undefined) => {
  return useQuery({
    queryKey: ['lessons', lessonId],
    queryFn: async () => {
      if (!lessonId) return null;
      const response = await lessonsApi.getById(lessonId);
      return response.data;
    },
    enabled: !!lessonId,
  });
};

export const useCreateLesson = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: lessonsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lessons'] });
    },
  });
};

export const useUpdateLesson = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: any) => lessonsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lessons'] });
    },
  });
};
