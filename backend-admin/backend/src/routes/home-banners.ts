import { Router } from 'express';
import {
  createBanner,
  getBanners,
  getBannerById,
  updateBanner,
  deleteBanner,
} from '../controllers/home-banners/homeBannerController.js';

const router = Router();

router.post('/', createBanner);
router.get('/', getBanners);
router.get('/:id', getBannerById);
router.put('/:id', updateBanner);
router.delete('/:id', deleteBanner);

export default router;
