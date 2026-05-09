import axiosInstance from './axiosInstance';

export interface InvoiceItem {
  id: number;
  course_id: number;
  course_title: string;
  price: number;
  original_price: number;
  discount_amount: number;
}

export interface Invoice {
  id: number;
  invoice_number: string;
  user_id: number;
  customer_name: string;
  customer_email: string;
  total_amount: number;
  subtotal: number;
  discount_amount: number;
  tax_amount: number;
  payment_method: string | null;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  issued_at: string;
  paid_at: string | null;
  items: InvoiceItem[];
}

export const invoicesApi = {
  getUserInvoices: async (userId: number): Promise<Invoice[]> => {
    const response = await axiosInstance.get(`/api/invoices/user/${userId}`);
    return response.data;
  },

  getInvoiceById: async (id: number): Promise<Invoice> => {
    const response = await axiosInstance.get(`/api/invoices/${id}`);
    return response.data;
  },
};
