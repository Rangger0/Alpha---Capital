import { Router } from 'express';
import {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getDashboardStats,
  getCalendarData,
  getTransactionsByDate,
} from '../controllers/transactionController';
import { authenticate } from '../middleware/auth';
import {
  createTransactionValidation,
  updateTransactionValidation,
  getTransactionsValidation,
} from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.post('/', createTransactionValidation, createTransaction);
router.get('/', getTransactionsValidation, getTransactions);
router.get('/dashboard/stats', getDashboardStats);
router.get('/calendar/data', getCalendarData);
router.get('/date/:date', getTransactionsByDate);
router.get('/:id', getTransactionById);
router.put('/:id', updateTransactionValidation, updateTransaction);
router.delete('/:id', deleteTransaction);

export default router;
