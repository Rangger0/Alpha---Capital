import { body, param, query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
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

// Auth validations
export const registerValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email tidak valid'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password minimal 6 karakter'),
  handleValidationErrors,
];

export const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email tidak valid'),
  body('password')
    .notEmpty()
    .withMessage('Password wajib diisi'),
  handleValidationErrors,
];

export const forgotPasswordValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email tidak valid'),
  handleValidationErrors,
];

export const resetPasswordValidation = [
  body('token')
    .notEmpty()
    .withMessage('Token wajib diisi'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password minimal 6 karakter'),
  handleValidationErrors,
];

// Transaction validations
export const createTransactionValidation = [
  body('type')
    .isIn(['income', 'expense'])
    .withMessage('Tipe harus income atau expense'),
  body('category')
    .notEmpty()
    .trim()
    .withMessage('Kategori wajib diisi'),
  body('amount')
    .isFloat({ min: 0 })
    .withMessage('Nominal harus berupa angka positif'),
  body('date')
    .isISO8601()
    .withMessage('Format tanggal tidak valid'),
  body('description')
    .optional()
    .trim(),
  handleValidationErrors,
];

export const updateTransactionValidation = [
  param('id')
    .isUUID()
    .withMessage('ID transaksi tidak valid'),
  body('type')
    .optional()
    .isIn(['income', 'expense'])
    .withMessage('Tipe harus income atau expense'),
  body('category')
    .optional()
    .notEmpty()
    .trim()
    .withMessage('Kategori tidak boleh kosong'),
  body('amount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Nominal harus berupa angka positif'),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Format tanggal tidak valid'),
  handleValidationErrors,
];

export const getTransactionsValidation = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Format tanggal mulai tidak valid'),
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('Format tanggal akhir tidak valid'),
  query('type')
    .optional()
    .isIn(['income', 'expense'])
    .withMessage('Tipe harus income atau expense'),
  query('category')
    .optional()
    .trim(),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page harus berupa angka positif'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit harus antara 1-100'),
  handleValidationErrors,
];

// Category validations
export const createCategoryValidation = [
  body('name')
    .notEmpty()
    .trim()
    .withMessage('Nama kategori wajib diisi'),
  body('type')
    .isIn(['income', 'expense'])
    .withMessage('Tipe harus income atau expense'),
  body('color')
    .optional()
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .withMessage('Format warna tidak valid (contoh: #A67C52)'),
  handleValidationErrors,
];
