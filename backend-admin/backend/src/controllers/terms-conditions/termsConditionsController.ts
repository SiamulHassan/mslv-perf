import { Request, Response } from 'express';
import { TermsConditions } from '../../models/index.js';

// Create Terms & Conditions
export const createTermsConditions = async (req: Request, res: Response) => {
  try {
    const terms = await TermsConditions.create(req.body);
    res.status(201).json(terms);
  } catch (error: any) {
    res.status(500).json({
      message: 'Error creating terms & conditions',
      error: error.message,
    });
  }
};

// Get all Terms & Conditions
export const getTermsConditions = async (req: Request, res: Response) => {
  try {
    const terms = await TermsConditions.findAll();
    res.status(200).json(terms);
  } catch (error: any) {
    res.status(500).json({
      message: 'Error fetching terms & conditions',
      error: error.message,
    });
  }
};

// Get Terms & Conditions by ID
export const getTermsConditionsById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const terms = await TermsConditions.findByPk(id);

    if (!terms) {
      return res.status(404).json({ message: 'Terms & conditions not found' });
    }

    res.status(200).json(terms);
  } catch (error: any) {
    res.status(500).json({
      message: 'Error fetching terms & conditions',
      error: error.message,
    });
  }
};

// Update Terms & Conditions
export const updateTermsConditions = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const terms = await TermsConditions.findByPk(id);

    if (!terms) {
      return res.status(404).json({ message: 'Terms & conditions not found' });
    }

    await terms.update(req.body);
    res.status(200).json(terms);
  } catch (error: any) {
    res.status(500).json({
      message: 'Error updating terms & conditions',
      error: error.message,
    });
  }
};

// Delete Terms & Conditions
export const deleteTermsConditions = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const terms = await TermsConditions.findByPk(id);

    if (!terms) {
      return res.status(404).json({ message: 'Terms & conditions not found' });
    }

    await terms.destroy();
    res
      .status(200)
      .json({ message: 'Terms & conditions deleted successfully' });
  } catch (error: any) {
    res.status(500).json({
      message: 'Error deleting terms & conditions',
      error: error.message,
    });
  }
};
