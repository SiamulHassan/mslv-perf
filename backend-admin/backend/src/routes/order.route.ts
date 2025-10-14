import { Router } from 'express';
import {} from '../controllers/index.js';
import getOrderTotal from '../controllers/order/getCartTotalController.js';
import {
  createOrderWithStockCheck,
  // createOrder,
  getOrderById,
  getOrders,
  trackOrder,
  updateOrderById,
} from '../controllers/order/orderController.js';
import { paginationMiddleware } from '../middlewares/index.js';

const router = Router();
router.post('/cart-total', getOrderTotal);
// router.get('/cart-total', getOrderTotal);
router.post('/', createOrderWithStockCheck);
router.get('/', paginationMiddleware, getOrders);
router.get('/:id', getOrderById);
router.put('/:id', updateOrderById);

// 
router.post('/track-order', trackOrder);

export default router;
