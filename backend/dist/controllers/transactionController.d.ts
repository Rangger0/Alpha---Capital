import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
export declare const createTransaction: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getTransactions: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getTransactionById: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateTransaction: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteTransaction: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getDashboardStats: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getCalendarData: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getTransactionsByDate: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=transactionController.d.ts.map