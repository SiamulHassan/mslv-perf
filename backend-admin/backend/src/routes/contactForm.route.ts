import { Router } from 'express';
import {
  createContactForm,
  getAllContactForms,
  getContactFormById,
  deleteContactForm,
} from '../controllers/contact-form/contactFormController.js';

const router = Router();

// POST - create contact form entry
router.post('/', createContactForm);

// GET - all contact form entries
router.get('/', getAllContactForms);

// GET - single entry by ID
router.get('/:id', getContactFormById);

// DELETE - delete by ID
router.delete('/:id', deleteContactForm);

export default router;
