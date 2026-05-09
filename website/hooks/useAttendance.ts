import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { attendanceApi } from '../api';

export const useAttendance = (params?: { class_id?: number; student_id?: number; date?: string }) => {
  return useQuery({
    queryKey: ['attendance', params],
    queryFn: () => attendanceApi.getAll(params),
  });
};

export const useMarkAttendance = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ classId, data }: { classId: number; data: { date: string; attendance: { student_id: number; status: "present" | "absent" | "late"; notes?: string }[] } }) => 
      attendanceApi.markClassAttendance(classId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
};
