import { Router } from 'express';
import {
  createRefundPolicy,
  getRefundPolicies,
  getRefundPolicyById,
  updateRefundPolicy,
  deleteRefundPolicy,
} from '../controllers/refund-policy/refundPolicyController.js';

const router = Router();

router.post('/', createRefundPolicy);
router.get('/', getRefundPolicies);
router.get('/:id', getRefundPolicyById);
router.put('/:id', updateRefundPolicy);
router.delete('/:id', deleteRefundPolicy);

export default router;
