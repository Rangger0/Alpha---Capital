import { Router } from 'express';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categoryController';
import { authenticate } from '../middleware/auth';
import { createCategoryValidation } from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.get('/', getCategories);
router.post('/', createCategoryValidation, createCategory);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

export default router;
