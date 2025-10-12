import { Router } from 'express';
import {
  createHowToOrder,
  getHowToOrders,
  getHowToOrderById,
  updateHowToOrder,
  deleteHowToOrder,
} from '../controllers/how-to-order/howToOrderController.js';

const router = Router();

router.post('/', createHowToOrder);
router.get('/', getHowToOrders);
router.get('/:id', getHowToOrderById);
router.put('/:id', updateHowToOrder);
router.delete('/:id', deleteHowToOrder);

export default router;
