import { useState, useEffect } from 'react';
import type { DashboardStats, CalendarData } from '@/types';
import api from '@/services/api';

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.getDashboardStats();
      if (response.data) {
        setStats(response.data);
      }
    } catch (err) {
      setError('Gagal memuat data dashboard');
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, isLoading, error, refetch: fetchStats };
};

export const useCalendarData = (year?: number, month?: number) => {
  const [data, setData] = useState<CalendarData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCalendarData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.getCalendarData(year, month);
      if (response.data) {
        setData(response.data);
      }
    } catch (err) {
      setError('Gagal memuat data kalender');
      console.error('Error fetching calendar data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCalendarData();
  }, [year, month]);

  return { data, isLoading, error, refetch: fetchCalendarData };
};
