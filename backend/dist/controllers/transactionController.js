"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionsByDate = exports.getCalendarData = exports.getDashboardStats = exports.deleteTransaction = exports.updateTransaction = exports.getTransactionById = exports.getTransactions = exports.createTransaction = void 0;
const database_1 = require("../config/database");
const createTransaction = async (req, res) => {
    try {
        const userId = req.userId;
        const { type, category, amount, description, date } = req.body;
        const result = await (0, database_1.query)(`INSERT INTO transactions (user_id, type, category, amount, description, date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`, [userId, type, category, amount, description || '', date]);
        res.status(201).json({
            success: true,
            message: 'Transaksi berhasil ditambahkan',
            data: result.rows[0],
        });
    }
    catch (error) {
        console.error('Create transaction error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.createTransaction = createTransaction;
const getTransactions = async (req, res) => {
    try {
        const userId = req.userId;
        const { startDate, endDate, type, category, page = '1', limit = '20', search } = req.query;
        let queryText = 'SELECT * FROM transactions WHERE user_id = $1';
        const params = [userId];
        let paramCount = 1;
        if (startDate) {
            paramCount++;
            queryText += ` AND date >= $${paramCount}`;
            params.push(startDate);
        }
        if (endDate) {
            paramCount++;
            queryText += ` AND date <= $${paramCount}`;
            params.push(endDate);
        }
        if (type) {
            paramCount++;
            queryText += ` AND type = $${paramCount}`;
            params.push(type);
        }
        if (category) {
            paramCount++;
            queryText += ` AND category ILIKE $${paramCount}`;
            params.push(`%${category}%`);
        }
        if (search) {
            paramCount++;
            queryText += ` AND (description ILIKE $${paramCount} OR category ILIKE $${paramCount})`;
            params.push(`%${search}%`);
        }
        // Get total count
        const countResult = await (0, database_1.query)(`SELECT COUNT(*) FROM (${queryText}) AS count_query`, params);
        const total = parseInt(countResult.rows[0].count);
        // Add sorting and pagination
        queryText += ' ORDER BY date DESC, created_at DESC';
        const offset = (parseInt(page) - 1) * parseInt(limit);
        paramCount++;
        queryText += ` LIMIT $${paramCount}`;
        params.push(limit);
        paramCount++;
        queryText += ` OFFSET $${paramCount}`;
        params.push(offset);
        const result = await (0, database_1.query)(queryText, params);
        res.json({
            success: true,
            data: {
                transactions: result.rows,
                pagination: {
                    page: parseInt(page),
                    limit: parseInt(limit),
                    total,
                    totalPages: Math.ceil(total / parseInt(limit)),
                },
            },
        });
    }
    catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getTransactions = getTransactions;
const getTransactionById = async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const result = await (0, database_1.query)('SELECT * FROM transactions WHERE id = $1 AND user_id = $2', [id, userId]);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Transaksi tidak ditemukan',
            });
            return;
        }
        res.json({
            success: true,
            data: result.rows[0],
        });
    }
    catch (error) {
        console.error('Get transaction error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getTransactionById = getTransactionById;
const updateTransaction = async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const { type, category, amount, description, date } = req.body;
        // Check if transaction exists
        const existing = await (0, database_1.query)('SELECT id FROM transactions WHERE id = $1 AND user_id = $2', [id, userId]);
        if (existing.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Transaksi tidak ditemukan',
            });
            return;
        }
        const result = await (0, database_1.query)(`UPDATE transactions 
       SET type = COALESCE($1, type),
           category = COALESCE($2, category),
           amount = COALESCE($3, amount),
           description = COALESCE($4, description),
           date = COALESCE($5, date),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 AND user_id = $7
       RETURNING *`, [type, category, amount, description, date, id, userId]);
        res.json({
            success: true,
            message: 'Transaksi berhasil diupdate',
            data: result.rows[0],
        });
    }
    catch (error) {
        console.error('Update transaction error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.updateTransaction = updateTransaction;
const deleteTransaction = async (req, res) => {
    try {
        const userId = req.userId;
        const { id } = req.params;
        const result = await (0, database_1.query)('DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING id', [id, userId]);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Transaksi tidak ditemukan',
            });
            return;
        }
        res.json({
            success: true,
            message: 'Transaksi berhasil dihapus',
        });
    }
    catch (error) {
        console.error('Delete transaction error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.deleteTransaction = deleteTransaction;
const getDashboardStats = async (req, res) => {
    try {
        const userId = req.userId;
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;
        // Get current balance
        const balanceResult = await (0, database_1.query)(`SELECT 
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) -
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as balance
       FROM transactions 
       WHERE user_id = $1`, [userId]);
        // Get monthly income and expense
        const monthlyResult = await (0, database_1.query)(`SELECT 
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
       FROM transactions 
       WHERE user_id = $1 
       AND EXTRACT(YEAR FROM date) = $2 
       AND EXTRACT(MONTH FROM date) = $3`, [userId, currentYear, currentMonth]);
        // Get last 7 days summary
        const last7DaysResult = await (0, database_1.query)(`SELECT 
        date,
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
       FROM transactions 
       WHERE user_id = $1 
       AND date >= CURRENT_DATE - INTERVAL '7 days'
       GROUP BY date
       ORDER BY date ASC`, [userId]);
        // Get monthly chart data (last 6 months)
        const chartResult = await (0, database_1.query)(`SELECT 
        TO_CHAR(date, 'YYYY-MM') as month,
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
       FROM transactions 
       WHERE user_id = $1 
       AND date >= CURRENT_DATE - INTERVAL '6 months'
       GROUP BY TO_CHAR(date, 'YYYY-MM')
       ORDER BY month ASC`, [userId]);
        // Get category breakdown for current month
        const categoryResult = await (0, database_1.query)(`SELECT 
        category,
        type,
        SUM(amount) as total
       FROM transactions 
       WHERE user_id = $1 
       AND EXTRACT(YEAR FROM date) = $2 
       AND EXTRACT(MONTH FROM date) = $3
       GROUP BY category, type
       ORDER BY total DESC`, [userId, currentYear, currentMonth]);
        res.json({
            success: true,
            data: {
                balance: parseFloat(balanceResult.rows[0].balance),
                monthlyIncome: parseFloat(monthlyResult.rows[0].income),
                monthlyExpense: parseFloat(monthlyResult.rows[0].expense),
                last7Days: last7DaysResult.rows,
                monthlyChart: chartResult.rows,
                categoryBreakdown: categoryResult.rows,
            },
        });
    }
    catch (error) {
        console.error('Get dashboard stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getDashboardStats = getDashboardStats;
const getCalendarData = async (req, res) => {
    try {
        const userId = req.userId;
        const { year, month } = req.query;
        const targetYear = year || new Date().getFullYear();
        const targetMonth = month || new Date().getMonth() + 1;
        const result = await (0, database_1.query)(`SELECT 
        date,
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense,
        COUNT(*) as transaction_count
       FROM transactions 
       WHERE user_id = $1 
       AND EXTRACT(YEAR FROM date) = $2 
       AND EXTRACT(MONTH FROM date) = $3
       GROUP BY date
       ORDER BY date ASC`, [userId, targetYear, targetMonth]);
        res.json({
            success: true,
            data: result.rows,
        });
    }
    catch (error) {
        console.error('Get calendar data error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getCalendarData = getCalendarData;
const getTransactionsByDate = async (req, res) => {
    try {
        const userId = req.userId;
        const { date } = req.params;
        const result = await (0, database_1.query)(`SELECT * FROM transactions 
       WHERE user_id = $1 AND date = $2
       ORDER BY created_at DESC`, [userId, date]);
        res.json({
            success: true,
            data: result.rows,
        });
    }
    catch (error) {
        console.error('Get transactions by date error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server',
        });
    }
};
exports.getTransactionsByDate = getTransactionsByDate;
//# sourceMappingURL=transactionController.js.map