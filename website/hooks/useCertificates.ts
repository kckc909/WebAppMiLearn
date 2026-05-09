import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { certificatesApi } from '../api/certificates.api';

// Get certificates by student
export const useStudentCertificates = (studentId: number | undefined) => {
  return useQuery({
    queryKey: ['certificates', 'student', studentId],
    queryFn: async () => {
      if (!studentId) return [];
      const response = await certificatesApi.getByStudent(studentId);
      return response.data || [];
    },
    enabled: !!studentId,
  });
};

// Check if student has certificate for a specific course
export const useHasCertificate = (studentId: number | undefined, courseId: number | undefined) => {
  return useQuery({
    queryKey: ['certificates', 'check', studentId, courseId],
    queryFn: async () => {
      if (!studentId || !courseId) return false;
      const response = await certificatesApi.checkForCourse(studentId, courseId);
      return response.data || false;
    },
    enabled: !!studentId && !!courseId,
  });
};

// Create certificate mutation
export const useCreateCertificate = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: {
      student_id: number;
      course_id: number;
      certificate_code: string;
      issued_at: string;
    }) => certificatesApi.create(data),
    onSuccess: (_, variables) => {
      // Invalidate certificates queries
      queryClient.invalidateQueries({ queryKey: ['certificates', 'student', variables.student_id] });
      queryClient.invalidateQueries({ queryKey: ['certificates', 'check', variables.student_id, variables.course_id] });
    },
  });
};

// Claim certificate mutation
export const useClaimCertificate = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: {
      student_id: number;
      course_id: number;
    }) => certificatesApi.claim(data),
    onSuccess: (_, variables) => {
      // Invalidate certificates queries
      queryClient.invalidateQueries({ queryKey: ['certificates', 'student', variables.student_id] });
      queryClient.invalidateQueries({ queryKey: ['certificates', 'check', variables.student_id, variables.course_id] });
    },
  });
};
