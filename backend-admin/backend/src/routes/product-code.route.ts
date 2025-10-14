import { Router } from 'express';
import {
  generateCode,
  getCodes,
  deleteCode,
} from '../controllers/product-code/productCodeController.js';
import { paginationMiddleware } from '../middlewares/pagination.js';

const router = Router();

router.post('/', generateCode);
router.get('/', paginationMiddleware, getCodes);
router.delete('/:id', deleteCode);

export default router;
