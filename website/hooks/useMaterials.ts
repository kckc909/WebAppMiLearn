import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { materialsApi } from '../api';

export const useMaterials = (params?: { course_id?: number; lesson_id?: number }) => {
  return useQuery({
    queryKey: ['materials', params],
    queryFn: () => materialsApi.getAll(params),
  });
};

export const useUploadMaterial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, data }: { file: File; data?: { course_id?: number; lesson_id?: number } }) => 
      materialsApi.uploadFile(file, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['materials'] });
    },
  });
};
