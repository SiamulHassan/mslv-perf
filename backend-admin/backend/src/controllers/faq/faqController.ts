import { Request, Response } from 'express';
import Faq from '../../models/faq/faq.js'; //

// Create
export const createFaq = async (req: Request, res: Response) => {
  try {
    const faq = await Faq.create(req.body);
    res.status(201).json({ success: true, data: faq });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, error: 'Failed to create privacy faq' });
  }
};

// Get all
export const getFaqs = async (_req: Request, res: Response) => {
  try {
    const faqs = await Faq.findAll();
    res.json({ success: true, data: faqs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to fetch faqs' });
  }
};

// Get one
export const getFaqById = async (req: Request, res: Response) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq)
      return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, data: faq });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to fetch faq' });
  }
};

// Update
export const updateFaq = async (req: Request, res: Response) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq)
      return res.status(404).json({ success: false, error: 'Not found' });

    await faq.update(req.body);
    res.json({ success: true, data: faq });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to update faq' });
  }
};

// Delete
export const deleteFaq = async (req: Request, res: Response) => {
  try {
    const policy = await Faq.findByPk(req.params.id);
    if (!policy)
      return res.status(404).json({ success: false, error: 'Not found' });

    await policy.destroy();
    res.json({ success: true, message: 'faq deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Failed to delete faq' });
  }
};
