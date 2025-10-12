import { Router } from 'express';
import {
  createPrivacyPolicy,
  getPrivacyPolicies,
  getPrivacyPolicyById,
  updatePrivacyPolicy,
  deletePrivacyPolicy,
} from '../controllers/privacy-policy/privacyPolicyController.js';

const router = Router();

router.post('/', createPrivacyPolicy);
router.get('/', getPrivacyPolicies);
router.get('/:id', getPrivacyPolicyById);
router.put('/:id', updatePrivacyPolicy);
router.delete('/:id', deletePrivacyPolicy);

export default router;
