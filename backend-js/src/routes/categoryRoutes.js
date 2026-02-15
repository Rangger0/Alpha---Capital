const express = require('express');
const router = express.Router();
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');
const { authenticate } = require('../middleware/auth');
const { createCategoryValidation } = require('../middleware/validation');

router.use(authenticate);

router.get('/', getCategories);
router.post('/', createCategoryValidation, createCategory);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

module.exports = router;
