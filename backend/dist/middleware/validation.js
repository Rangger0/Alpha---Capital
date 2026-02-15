"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategoryValidation = exports.getTransactionsValidation = exports.updateTransactionValidation = exports.createTransactionValidation = exports.resetPasswordValidation = exports.forgotPasswordValidation = exports.loginValidation = exports.registerValidation = exports.handleValidationErrors = void 0;
const express_validator_1 = require("express-validator");
const handleValidationErrors = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        res.status(400).json({
            success: false,
            message: 'Validasi gagal',
            errors: errors.array(),
        });
        return;
    }
    next();
};
exports.handleValidationErrors = handleValidationErrors;
// Auth validations
exports.registerValidation = [
    (0, express_validator_1.body)('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Email tidak valid'),
    (0, express_validator_1.body)('password')
        .isLength({ min: 6 })
        .withMessage('Password minimal 6 karakter'),
    exports.handleValidationErrors,
];
exports.loginValidation = [
    (0, express_validator_1.body)('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Email tidak valid'),
    (0, express_validator_1.body)('password')
        .notEmpty()
        .withMessage('Password wajib diisi'),
    exports.handleValidationErrors,
];
exports.forgotPasswordValidation = [
    (0, express_validator_1.body)('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Email tidak valid'),
    exports.handleValidationErrors,
];
exports.resetPasswordValidation = [
    (0, express_validator_1.body)('token')
        .notEmpty()
        .withMessage('Token wajib diisi'),
    (0, express_validator_1.body)('password')
        .isLength({ min: 6 })
        .withMessage('Password minimal 6 karakter'),
    exports.handleValidationErrors,
];
// Transaction validations
exports.createTransactionValidation = [
    (0, express_validator_1.body)('type')
        .isIn(['income', 'expense'])
        .withMessage('Tipe harus income atau expense'),
    (0, express_validator_1.body)('category')
        .notEmpty()
        .trim()
        .withMessage('Kategori wajib diisi'),
    (0, express_validator_1.body)('amount')
        .isFloat({ min: 0 })
        .withMessage('Nominal harus berupa angka positif'),
    (0, express_validator_1.body)('date')
        .isISO8601()
        .withMessage('Format tanggal tidak valid'),
    (0, express_validator_1.body)('description')
        .optional()
        .trim(),
    exports.handleValidationErrors,
];
exports.updateTransactionValidation = [
    (0, express_validator_1.param)('id')
        .isUUID()
        .withMessage('ID transaksi tidak valid'),
    (0, express_validator_1.body)('type')
        .optional()
        .isIn(['income', 'expense'])
        .withMessage('Tipe harus income atau expense'),
    (0, express_validator_1.body)('category')
        .optional()
        .notEmpty()
        .trim()
        .withMessage('Kategori tidak boleh kosong'),
    (0, express_validator_1.body)('amount')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Nominal harus berupa angka positif'),
    (0, express_validator_1.body)('date')
        .optional()
        .isISO8601()
        .withMessage('Format tanggal tidak valid'),
    exports.handleValidationErrors,
];
exports.getTransactionsValidation = [
    (0, express_validator_1.query)('startDate')
        .optional()
        .isISO8601()
        .withMessage('Format tanggal mulai tidak valid'),
    (0, express_validator_1.query)('endDate')
        .optional()
        .isISO8601()
        .withMessage('Format tanggal akhir tidak valid'),
    (0, express_validator_1.query)('type')
        .optional()
        .isIn(['income', 'expense'])
        .withMessage('Tipe harus income atau expense'),
    (0, express_validator_1.query)('category')
        .optional()
        .trim(),
    (0, express_validator_1.query)('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page harus berupa angka positif'),
    (0, express_validator_1.query)('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit harus antara 1-100'),
    exports.handleValidationErrors,
];
// Category validations
exports.createCategoryValidation = [
    (0, express_validator_1.body)('name')
        .notEmpty()
        .trim()
        .withMessage('Nama kategori wajib diisi'),
    (0, express_validator_1.body)('type')
        .isIn(['income', 'expense'])
        .withMessage('Tipe harus income atau expense'),
    (0, express_validator_1.body)('color')
        .optional()
        .matches(/^#[0-9A-Fa-f]{6}$/)
        .withMessage('Format warna tidak valid (contoh: #A67C52)'),
    exports.handleValidationErrors,
];
//# sourceMappingURL=validation.js.map