// routes/blogRoutes.ts
import { Router } from 'express';
import {
  handleCreateBanner,
  handleGetBanner,
} from '../controllers/banner/bannerController.js';

const router = Router();

router.post('/', handleCreateBanner);
router.get('/', handleGetBanner);
// router.get('/:id', getBlogById);
// router.put('/:id', updateBlog);
// router.delete('/:id', deleteBlog);

export default router;
