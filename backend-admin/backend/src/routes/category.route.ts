import { Router } from 'express';
import {
  handleCreateCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from '../controllers/category/categoryController.js';
import { paginationMiddleware } from '../middlewares/index.js';
import { authenticate } from '../middlewares/authAdminMiddleware.js';
import { requirePermission } from '../middlewares/permissionMiddleware.js';

const router = Router();

router.get('/', paginationMiddleware, getCategories); // ?type=parent | sub | all
router.get('/:id', getCategoryById);
router.post('/', authenticate, requirePermission('cms'), handleCreateCategory);
// router.post(
//   '/',
//   authenticate,
//   requirePermission('category'),
//   handleCreateCategory
// );
router.put('/:id', authenticate, requirePermission('cms'), updateCategory);
router.delete('/:id', authenticate, requirePermission('cms'), deleteCategory);

export default router;
