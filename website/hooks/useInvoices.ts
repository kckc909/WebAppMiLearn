import { useQuery } from '@tanstack/react-query';
import { invoicesApi, Invoice } from '../api/invoices.api';

export const useUserInvoices = (userId: number | undefined) => {
  return useQuery<Invoice[], Error>({
    queryKey: ['invoices', 'user', userId],
    queryFn: () => invoicesApi.getUserInvoices(userId!),
    enabled: !!userId,
  });
};

export const useInvoiceById = (id: number | undefined) => {
  return useQuery<Invoice, Error>({
    queryKey: ['invoices', id],
    queryFn: () => invoicesApi.getInvoiceById(id!),
    enabled: !!id,
  });
};
