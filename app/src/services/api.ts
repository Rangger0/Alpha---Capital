import axios, { type AxiosInstance, type AxiosError } from 'axios';
import type { ApiResponse, AuthResponse, DashboardStats, Transaction, Category, CalendarData, PaginationData } from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add auth token to requests
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle token expiration
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth
  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', { email, password });
    if (response.data.data?.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', { email, password });
    if (response.data.data?.token) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  }

  async getMe(): Promise<ApiResponse<{ user: { id: string; email: string; createdAt: string } }>> {
    const response = await this.client.get('/auth/me');
    return response.data;
  }

  async forgotPassword(email: string): Promise<ApiResponse<void>> {
    const response = await this.client.post('/auth/forgot-password', { email });
    return response.data;
  }

  async resetPassword(token: string, password: string): Promise<ApiResponse<void>> {
    const response = await this.client.post('/auth/reset-password', { token, password });
    return response.data;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // Transactions
  async getTransactions(params?: {
    startDate?: string;
    endDate?: string;
    type?: string;
    category?: string;
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<ApiResponse<PaginationData<Transaction>>> {
    const response = await this.client.get('/transactions', { params });
    return response.data;
  }

  async getTransactionById(id: string): Promise<ApiResponse<Transaction>> {
    const response = await this.client.get(`/transactions/${id}`);
    return response.data;
  }

  async createTransaction(data: Omit<Transaction, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Transaction>> {
    const response = await this.client.post('/transactions', data);
    return response.data;
  }

  async updateTransaction(id: string, data: Partial<Transaction>): Promise<ApiResponse<Transaction>> {
    const response = await this.client.put(`/transactions/${id}`, data);
    return response.data;
  }

  async deleteTransaction(id: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/transactions/${id}`);
    return response.data;
  }

  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    const response = await this.client.get('/transactions/dashboard/stats');
    return response.data;
  }

  async getCalendarData(year?: number, month?: number): Promise<ApiResponse<CalendarData[]>> {
    const response = await this.client.get('/transactions/calendar/data', {
      params: { year, month },
    });
    return response.data;
  }

  async getTransactionsByDate(date: string): Promise<ApiResponse<Transaction[]>> {
    const response = await this.client.get(`/transactions/date/${date}`);
    return response.data;
  }

  // Categories
  async getCategories(type?: string): Promise<ApiResponse<Category[]>> {
    const response = await this.client.get('/categories', { params: { type } });
    return response.data;
  }

  async createCategory(data: { name: string; type: 'income' | 'expense'; color?: string }): Promise<ApiResponse<Category>> {
    const response = await this.client.post('/categories', data);
    return response.data;
  }

  async updateCategory(id: string, data: { name?: string; color?: string }): Promise<ApiResponse<Category>> {
    const response = await this.client.put(`/categories/${id}`, data);
    return response.data;
  }

  async deleteCategory(id: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/categories/${id}`);
    return response.data;
  }
}

export const api = new ApiService();
export default api;
