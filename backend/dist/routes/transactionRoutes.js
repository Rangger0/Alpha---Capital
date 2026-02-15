"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const transactionController_1 = require("../controllers/transactionController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.post('/', validation_1.createTransactionValidation, transactionController_1.createTransaction);
router.get('/', validation_1.getTransactionsValidation, transactionController_1.getTransactions);
router.get('/dashboard/stats', transactionController_1.getDashboardStats);
router.get('/calendar/data', transactionController_1.getCalendarData);
router.get('/date/:date', transactionController_1.getTransactionsByDate);
router.get('/:id', transactionController_1.getTransactionById);
router.put('/:id', validation_1.updateTransactionValidation, transactionController_1.updateTransaction);
router.delete('/:id', transactionController_1.deleteTransaction);
exports.default = router;
//# sourceMappingURL=transactionRoutes.js.map