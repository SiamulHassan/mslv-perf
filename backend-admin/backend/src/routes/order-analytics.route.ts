import { Router } from 'express';
import * as analyticsController from '../controllers/analytics/analyticsController.js';
import { authenticate } from '../middlewares/authAdminMiddleware.js';
import { requirePermission } from '../middlewares/permissionMiddleware.js';

const router = Router();

router.get(
  '/dashboard',
  authenticate,
  requirePermission('dashboard'),
  analyticsController.getDashboardAnalytics
);
router.get('/revenue', analyticsController.getTotalRevenue);
router.get('/profit', analyticsController.getTotalProfit);
router.get('/orders', analyticsController.getOrderCounts);

export default router;
