const { body, param, query, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validasi gagal',
      errors: errors.array(),
    });
  }
  next();
};

// Auth validations
const registerValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email tidak valid'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password minimal 6 karakter'),
  handleValidationErrors,
];

const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email tidak valid'),
  body('password')
    .notEmpty()
    .withMessage('Password wajib diisi'),
  handleValidationErrors,
];

const forgotPasswordValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email tidak valid'),
  handleValidationErrors,
];

const resetPasswordValidation = [
  body('token')
    .notEmpty()
    .withMessage('Token wajib diisi'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password minimal 6 karakter'),
  handleValidationErrors,
];

// Transaction validations
const createTransactionValidation = [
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

const updateTransactionValidation = [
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

const getTransactionsValidation = [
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
const createCategoryValidation = [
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

module.exports = {
  handleValidationErrors,
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  createTransactionValidation,
  updateTransactionValidation,
  getTransactionsValidation,
  createCategoryValidation,
};
