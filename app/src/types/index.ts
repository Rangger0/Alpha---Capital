export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  userId: string;
  name: string;
  type: 'income' | 'expense';
  color: string;
  createdAt: string;
}

export interface DashboardStats {
  balance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  last7Days: {
    date: string;
    income: number;
    expense: number;
  }[];
  monthlyChart: {
    month: string;
    income: number;
    expense: number;
  }[];
  categoryBreakdown: {
    category: string;
    type: string;
    total: number;
  }[];
}

export interface CalendarData {
  date: string;
  income: number;
  expense: number;
  transactionCount: number;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export interface PaginationData<T> {
  transactions: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type Theme = 'light' | 'dark';
