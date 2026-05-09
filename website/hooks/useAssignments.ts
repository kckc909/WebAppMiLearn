import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { assignmentsApi } from '../api';

export const useAssignments = (params?: { course_id?: number; lesson_id?: number }) => {
  return useQuery({
    queryKey: ['assignments', params],
    queryFn: () => assignmentsApi.getAll(params),
  });
};

export const useSubmitAssignment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ assignmentId, studentId, data }: { assignmentId: number; studentId: number; data: { content?: string; file_url?: string } }) => 
      assignmentsApi.submit(assignmentId, studentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
    },
  });
};
