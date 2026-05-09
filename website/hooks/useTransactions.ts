import { useQuery } from '@tanstack/react-query';
import { transactionsApi } from '../api';

export const useTransactions = (params?: { student_id?: number; type?: string }) => {
  return useQuery({
    queryKey: ['transactions', params],
    queryFn: () => transactionsApi.getAll(params),
  });
};

export const useMyTransactions = (studentId: number) => {
  return useQuery({
    queryKey: ['transactions', 'my', studentId],
    queryFn: () => transactionsApi.getMyTransactions(studentId),
  });
};
