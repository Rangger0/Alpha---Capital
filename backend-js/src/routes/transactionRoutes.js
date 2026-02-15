const express = require('express');
const router = express.Router();
const {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getDashboardStats,
  getCalendarData,
  getTransactionsByDate,
} = require('../controllers/transactionController');
const { authenticate } = require('../middleware/auth');
const {
  createTransactionValidation,
  updateTransactionValidation,
  getTransactionsValidation,
} = require('../middleware/validation');

router.use(authenticate);

router.post('/', createTransactionValidation, createTransaction);
router.get('/', getTransactionsValidation, getTransactions);
router.get('/dashboard/stats', getDashboardStats);
router.get('/calendar/data', getCalendarData);
router.get('/date/:date', getTransactionsByDate);
router.get('/:id', getTransactionById);
router.put('/:id', updateTransactionValidation, updateTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;
