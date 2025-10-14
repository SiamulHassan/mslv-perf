import { Request, Response } from 'express';
import { AboutUs } from '../../models/index.js';

// Create About Us content
export const createAboutContents = async (req: Request, res: Response) => {
  try {
    const aboutUs = await AboutUs.create(req.body);
    res.status(201).json({
      success: true,
      message: 'About Us content created successfully',
      data: aboutUs,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all About Us contents
export const getAboutContents = async (_req: Request, res: Response) => {
  try {
    const aboutUsList = await AboutUs.findAll();
    res.status(200).json({ success: true, data: aboutUsList });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single About Us by ID
export const getAboutContentById = async (req: Request, res: Response) => {
  try {
    const aboutUs = await AboutUs.findByPk(req.params.id);
    if (!aboutUs) {
      return res
        .status(404)
        .json({ success: false, message: 'About Us content not found' });
    }
    res.status(200).json({ success: true, data: aboutUs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update About Us by ID
export const updateAboutContents = async (req: Request, res: Response) => {
  try {
    const aboutUs = await AboutUs.findByPk(req.params.id);
    if (!aboutUs) {
      return res
        .status(404)
        .json({ success: false, message: 'About Us content not found' });
    }

    await aboutUs.update(req.body);
    res.status(200).json({
      success: true,
      message: 'About Us content updated successfully',
      data: aboutUs,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete About Us by ID
export const deleteAboutContents = async (req: Request, res: Response) => {
  try {
    const aboutUs = await AboutUs.findByPk(req.params.id);
    if (!aboutUs) {
      return res
        .status(404)
        .json({ success: false, message: 'About Us content not found' });
    }

    await aboutUs.destroy();
    res.status(200).json({
      success: true,
      message: 'About Us content deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
