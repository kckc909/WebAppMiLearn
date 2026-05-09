import { useState, useEffect } from 'react';
import { verificationsApi, InstructorVerification } from '../api/verifications.api';

// Hook for fetching verifications by status
export const useVerifications = (status?: string) => {
    const [data, setData] = useState<InstructorVerification[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refetch = async () => {
        try {
            setLoading(true);
            const response = await verificationsApi.getAll(status);
            if (response.success) {
                setData(response.data);
            } else {
                setError(response.error || 'Failed to fetch verifications');
            }
        } catch (err: any) {
            setError(err.message || 'Failed to fetch verifications');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refetch();
    }, [status]);

    return { data, loading, error, refetch };
};

// Hook for verification statistics
export const useVerificationStats = () => {
    const [stats, setStats] = useState({
        pending: 0,
        approved: 0,
        rejected: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const [pendingRes, approvedRes, rejectedRes] = await Promise.all([
                verificationsApi.getAll('PENDING'),
                verificationsApi.getAll('APPROVED'),
                verificationsApi.getAll('REJECTED')
            ]);

            setStats({
                pending: pendingRes.success ? pendingRes.data.length : 0,
                approved: approvedRes.success ? approvedRes.data.length : 0,
                rejected: rejectedRes.success ? rejectedRes.data.length : 0
            });
        } catch (err: any) {
            setError(err.message || 'Failed to fetch stats');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return { stats, loading, error, refetch: fetchStats };
};

// Hook for verification actions (approve/reject)
export const useVerificationActions = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const approveVerification = async (verificationId: number, adminId?: number) => {
        try {
            setLoading(true);
            setError(null);
            const response = await verificationsApi.update(verificationId, { 
                status: 'APPROVED',
                reviewed_by: adminId
            });
            if (!response.success) {
                throw new Error(response.error);
            }
            return response;
        } catch (err: any) {
            const errorMessage = err.message || 'Failed to approve verification';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const rejectVerification = async (verificationId: number, reason?: string, adminId?: number) => {
        try {
            setLoading(true);
            setError(null);
            const response = await verificationsApi.update(verificationId, { 
                status: 'REJECTED',
                rejection_reason: reason,
                reviewed_by: adminId
            });
            if (!response.success) {
                throw new Error(response.error);
            }
            return response;
        } catch (err: any) {
            const errorMessage = err.message || 'Failed to reject verification';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const deleteVerification = async (verificationId: number) => {
        try {
            setLoading(true);
            setError(null);
            const response = await verificationsApi.delete(verificationId);
            if (!response.success) {
                throw new Error(response.error);
            }
            return response;
        } catch (err: any) {
            const errorMessage = err.message || 'Failed to delete verification';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return { 
        approveVerification, 
        rejectVerification, 
        deleteVerification, 
        loading, 
        error 
    };
};
