import { Request, Response } from 'express';
import { Category } from '../../models/category/index.js';
import { Op } from 'sequelize';
import {
  createCategory,
  getDocument,
  getById,
  updateDocuments,
} from '../../services/category/index.js';

// Create category (parent or sub)
export const handleCreateCategory = async (req: Request, res: Response) => {
  try {
    const category = await createCategory(req.body);
    return res.status(201).json({ success: true, category });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get all categories with filters
export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await getDocument(req);
    return res.status(200).json(categories);
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get single category
export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = await getById(id);
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: 'Category not found' });
    }
    return res.status(200).json({ success: true, category });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Update category
export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const category = await updateDocuments(id, req, res);
    return res.status(200).json({ success: true, category });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// delete category
export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const category = await Category.findByPk(id);
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: 'Category not found' });
    }

    await category.destroy();

    return res
      .status(200)
      .json({ success: true, message: 'Category deleted successfully' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
