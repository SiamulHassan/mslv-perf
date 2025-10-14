import { Router } from 'express';
import userRoutes from './userRoutes.js'; // No .js, ESM resolves .ts via ts-node
import adminRoutes from './auth/adminAuth.route.js';
import categoryRoutes from './category.route.js';
import productsRoutes from './product.route.js';
import uploadRoutes from '../utils/image-upload.js';
import aboutRoutes from './about.route.js';
import contactRoutes from './contact.route.js';
import termsConditionRoutes from './terms-condition.route.js';
import refundPolicyRoutes from './refund-policy.route.js';
import blogRoutes from './blog.route.js';
import howToOrderRoutes from './howToOrder.route.js';
import orderRoutes from './order.route.js';
import collectionRoutes from './collectionRoutes.js';
// import bannerRoutes from './banner.route.js';
import couponsRoutes from './coupon.route.js';
import homeBannerRoutes from './home-banners.js';
import orderAnalyticsRoutes from './order-analytics.route.js';
import { authenticate } from '../middlewares/authAdminMiddleware.js';
import { requirePermission } from '../middlewares/permissionMiddleware.js';
import webSettings from './webSettings.route.js';
import contactFormRoutes from './contactForm.route.js';
import productCodeRoutes from './product-code.route.js';
import PrivacyPolicyRoutes from './privacy-policy.route.js';
import faqRoutes from './faq.route.js';

const router = Router();

router.use('/admin', adminRoutes);
router.use('/auth', userRoutes);

router.use('/categories', categoryRoutes);
router.use('/products', productsRoutes);
router.use('/product-codes', productCodeRoutes);
router.use('/orders', orderRoutes);
router.use('/order-analytics', orderAnalyticsRoutes);
router.use('/websettings', webSettings);

// static
router.use('/about-contents', aboutRoutes);
router.use('/contact-contents', contactRoutes);
router.use('/terms-conditions', termsConditionRoutes);
router.use('/refund-policy', refundPolicyRoutes);
router.use('/blogs', blogRoutes);
router.use('/how-to-order', howToOrderRoutes);
router.use('/collections', collectionRoutes);
router.use('/coupons', couponsRoutes);
router.use('/contact-forms', contactFormRoutes);
router.use('/privacy-policy', PrivacyPolicyRoutes);
router.use('/faqs', faqRoutes);

router.use('/home-banners', homeBannerRoutes);

// image-upload.
router.use('/upload', uploadRoutes);

export default router;
