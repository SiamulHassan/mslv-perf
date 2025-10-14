import { Router } from 'express';
import {
  createAboutContents,
  getAboutContents,
  getAboutContentById,
  updateAboutContents,
  deleteAboutContents,
} from '../controllers/about-us/aboutController.js';

const router = Router();

router.post('/', createAboutContents);
router.get('/', getAboutContents);
router.get('/:id', getAboutContentById);
router.put('/:id', updateAboutContents);
router.delete('/:id', deleteAboutContents);

export default router;
