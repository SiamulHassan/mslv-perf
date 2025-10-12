import { Request, Response } from 'express';
import { Contact } from '../../models/index.js';

// Create Contact Us content
export const createContactContents = async (req: Request, res: Response) => {
  try {
    const contactUs = await Contact.create(req.body);
    res.status(201).json({
      success: true,
      message: 'contactUs content created successfully',
      data: contactUs,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all contactUs  contents
export const getContactContents = async (_req: Request, res: Response) => {
  try {
    const contactUsList = await Contact.findAll();
    res.status(200).json({ success: true, data: contactUsList });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single contactUs by ID
export const getContactContentById = async (req: Request, res: Response) => {
  try {
    const contactUs = await Contact.findByPk(req.params.id);
    if (!contactUs) {
      return res
        .status(404)
        .json({ success: false, message: 'Contact Us content not found' });
    }
    res.status(200).json({ success: true, data: contactUs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update contactUs by ID
export const updateContactContents = async (req: Request, res: Response) => {
  try {
    const contactUs = await Contact.findByPk(req.params.id);
    if (!contactUs) {
      return res
        .status(404)
        .json({ success: false, message: 'Contact Us content not found' });
    }

    await contactUs.update(req.body);
    res.status(200).json({
      success: true,
      message: 'Contact Us content updated successfully',
      data: contactUs,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete contactUs by ID
export const deleteContactContents = async (req: Request, res: Response) => {
  try {
    const contactUs = await Contact.findByPk(req.params.id);
    if (!contactUs) {
      return res
        .status(404)
        .json({ success: false, message: 'About Us content not found' });
    }

    await contactUs.destroy();
    res.status(200).json({
      success: true,
      message: 'Contact Us content deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
