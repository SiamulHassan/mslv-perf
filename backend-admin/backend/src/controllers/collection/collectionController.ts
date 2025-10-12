import { Request, Response } from 'express';
import { Collection, Product } from '../../models/index.js';

// ✅ Get all collections with products
export const getCollections = async (req: Request, res: Response) => {
  try {
    const collections = await Collection.findAll({
      include: [{ model: Product, as: 'products' }],
    });
    res.json(collections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch collections' });
  }
};
//Crete collection
// ✅ Get a single collection with products
export const createCollection = async (req: Request, res: Response) => {
  try {
    const collection = await Collection.create({
      ...req.body,
    });

    return res.status(201).json({ success: true, collection });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch collection' });
  }
};

// ✅ Get a single collection with products
export const getCollection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const collection = await Collection.findByPk(id, {
      include: [{ model: Product, as: 'products' }],
    });

    if (!collection)
      return res.status(404).json({ message: 'Collection not found' });
    res.json(collection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch collection' });
  }
};

// ✅ Add products to a collection
export const addProductsToCollection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // collectionId
    const { productIds } = req.body as { productIds: string[] };

    if (!productIds || !Array.isArray(productIds)) {
      return res.status(400).json({ message: 'productIds must be an array' });
    }

    const collection = await Collection.findByPk(id);
    if (!collection) {
      return res.status(404).json({ message: 'Collection not found' });
    }

    const products = await Product.findAll({ where: { id: productIds } });
    if (!products.length) {
      return res.status(404).json({ message: 'No valid products found' });
    }

    await collection.addProducts(products);

    const updatedCollection = await Collection.findByPk(id, {
      include: [{ model: Product, as: 'products' }],
    });

    res.json({
      message: 'Products added successfully',
      collection: updatedCollection,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to add products to collection' });
  }
};
