import { useState, useEffect, useCallback } from 'react';
import type { Transaction, PaginationData } from '@/types';
import api from '@/services/api';

interface UseTransactionsOptions {
  startDate?: string;
  endDate?: string;
  type?: string;
  category?: string;
  page?: number;
  limit?: number;
  search?: string;
}

export const useTransactions = (options: UseTransactionsOptions = {}) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [pagination, setPagination] = useState<PaginationData<Transaction>['pagination'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.getTransactions(options);
      if (response.data) {
        setTransactions(response.data.transactions);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setError('Gagal memuat transaksi');
      console.error('Error fetching transactions:', err);
    } finally {
      setIsLoading(false);
    }
  }, [options]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const createTransaction = async (data: Omit<Transaction, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    const response = await api.createTransaction(data);
    if (response.success) {
      await fetchTransactions();
    }
    return response;
  };

  const updateTransaction = async (id: string, data: Partial<Transaction>) => {
    const response = await api.updateTransaction(id, data);
    if (response.success) {
      await fetchTransactions();
    }
    return response;
  };

  const deleteTransaction = async (id: string) => {
    const response = await api.deleteTransaction(id);
    if (response.success) {
      await fetchTransactions();
    }
    return response;
  };

  return {
    transactions,
    pagination,
    isLoading,
    error,
    refetch: fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
};

export const useTransaction = (id: string | null) => {
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchTransaction = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.getTransactionById(id);
        if (response.data) {
          setTransaction(response.data);
        }
      } catch (err) {
        setError('Gagal memuat transaksi');
        console.error('Error fetching transaction:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransaction();
  }, [id]);

  return { transaction, isLoading, error };
};
