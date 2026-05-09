
import { accountsApi } from '@/api/accounts.api';
import { Account } from '@/types/types';
import { useEffect, useState } from 'react';

export const useAccounts = () => {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAccounts = async () => {
        setLoading(true);
        try {
            const response = await accountsApi.getAll();
            if (response.success) {
                setAccounts(response.data || []);
                setError(null);
            } else {
                setError(response.error || 'Failed to fetch accounts');
                setAccounts([]);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to fetch accounts');
            setAccounts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAccounts();
    }, []);

    const createAccount = async (accountData: Partial<Account>) => {
        try {
            const response = await accountsApi.create(accountData);
            await fetchAccounts(); // Refresh list
            return response;
        } catch (err: any) {
            throw new Error(err.message || 'Failed to create account');
        }
    };

    const updateAccount = async (id: number, accountData: Partial<Account>) => {
        try {
            const response = await accountsApi.update(id, accountData);
            await fetchAccounts(); // Refresh list
            return response;
        } catch (err: any) {
            throw new Error(err.message || 'Failed to update account');
        }
    };

    const deleteAccount = async (id: number) => {
        try {
            const response = await accountsApi.delete(id);
            await fetchAccounts(); // Refresh list
            return response;
        } catch (err: any) {
            throw new Error(err.message || 'Failed to delete account');
        }
    };

    return {
        accounts,
        loading,
        error,
        fetchAccounts,
        createAccount,
        updateAccount,
        deleteAccount,
        refetch: fetchAccounts
    };
};

export const useAccount = (id: number) => {
    const [account, setAccount] = useState<Account | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAccount = async () => {
        setLoading(true);
        try {
            const response = await accountsApi.getById(id);
            if (response.success) {
                setAccount(response.data);
                setError(null);
            } else {
                setError(response.error || 'Failed to fetch account');
                setAccount(null);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to fetch account');
            setAccount(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchAccount();
        }
    }, [id]);

    const updateAccountData = async (accountData: Partial<Account>) => {
        try {
            const response = await accountsApi.update(id, accountData);
            await fetchAccount(); // Refresh data
            return response;
        } catch (err: any) {
            throw new Error(err.message || 'Failed to update account');
        }
    };

    return {
        account,
        loading,
        error,
        updateAccount: updateAccountData,
        refetch: fetchAccount
    };
};
