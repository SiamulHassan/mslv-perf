import { Router } from 'express';
import {
  createTermsConditions,
  getTermsConditions,
  getTermsConditionsById,
  updateTermsConditions,
  deleteTermsConditions,
} from '../controllers/terms-conditions/termsConditionsController.js';

const router = Router();

router.post('/', createTermsConditions);
router.get('/', getTermsConditions);
router.get('/:id', getTermsConditionsById);
router.put('/:id', updateTermsConditions);
router.delete('/:id', deleteTermsConditions);

export default router;
