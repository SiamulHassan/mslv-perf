import { Router } from 'express';
import {
  handleCreateProduct,
  handleGetProducts,
  getProductById,
  handleUpdateProduct,
  deleteProduct,
  handleGetColors,
  handleGetSizes,
} from '../controllers/index.js';
import { paginationMiddleware } from '../middlewares/index.js';
import { authenticate } from '../middlewares/authAdminMiddleware.js';
import { requirePermission } from '../middlewares/permissionMiddleware.js';

const router = Router();

router.post(
  '/',
  authenticate,
  requirePermission('product_management'),
  handleCreateProduct
);
router.get('/', paginationMiddleware, handleGetProducts);
router.get('/product-colors', handleGetColors);
router.get('/product-sizes', handleGetSizes);
router.get('/:id', getProductById);
router.put(
  '/:id',
  authenticate,
  requirePermission('product_management'),
  handleUpdateProduct
);
router.delete(
  '/:id',
  authenticate,
  requirePermission('product_management'),
  deleteProduct
);

export default router;
