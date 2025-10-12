// src/routes/websiteSettingsRoutes.ts
import { Router } from 'express';
import {
  handleCreateWebsiteSettings,
  handleGetWebsiteSettings,
  handleGetWebsiteSetting,
  handleUpdateWebsiteSettings,
  handleDeleteWebsiteSettings,
} from '../controllers/website-settings/website-settings.js';

const router = Router();

router.post('/', handleCreateWebsiteSettings);
router.get('/', handleGetWebsiteSettings);
router.get('/:id', handleGetWebsiteSetting);
router.put('/:id', handleUpdateWebsiteSettings);
router.delete('/:id', handleDeleteWebsiteSettings);

export default router;
