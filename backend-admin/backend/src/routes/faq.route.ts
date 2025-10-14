import { Router } from 'express';
import {
  createFaq,
  getFaqs,
  getFaqById,
  updateFaq,
  deleteFaq,
} from '../controllers/faq/faqController.js';

const router = Router();

router.post('/', createFaq);
router.get('/', getFaqs);
router.get('/:id', getFaqById);
router.put('/:id', updateFaq);
router.delete('/:id', deleteFaq);

export default router;
