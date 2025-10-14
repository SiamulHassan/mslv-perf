import { Router } from 'express';
import {
  getCollections,
  getCollection,
  addProductsToCollection,
  createCollection,
} from '../controllers/collection/collectionController.js';

const router = Router();

// POST create collection
router.post('/', createCollection);

// GET /api/collections
router.get('/', getCollections);

// GET /api/collections/:id
router.get('/:id', getCollection);

// POST /api/collections/:id/products
router.post('/:id/products', addProductsToCollection);

export default router;
