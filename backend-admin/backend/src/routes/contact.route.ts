import { Router } from 'express';
import {
  createContactContents,
  getContactContents,
  getContactContentById,
  updateContactContents,
  deleteContactContents,
} from '../controllers/contact-us/contactController.js';

const router = Router();

router.post('/', createContactContents);
router.get('/', getContactContents);
router.get('/:id', getContactContentById);
router.put('/:id', updateContactContents);
router.delete('/:id', deleteContactContents);

export default router;
