// src/controllers/WebsiteSettingsController.ts
import { Request, Response } from 'express';
import {
  createWebsiteSettings,
  getAllWebsiteSettings,
  getWebsiteSettingsById,
  updateWebsiteSettings,
  deleteWebsiteSettings,
} from '../../services/website-settings/website-settings.js';

export const handleCreateWebsiteSettings = async (req: Request, res: Response) => {
  try {
    const settings = await createWebsiteSettings(req.body);
    res.status(201).json({ success: true, settings });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const handleGetWebsiteSettings = async (req: Request, res: Response) => {
  try {
    const settings = await getAllWebsiteSettings();
    res.status(200).json({ success: true, settings });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const handleGetWebsiteSetting = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const settings = await getWebsiteSettingsById(id);
    if (!settings)
      return res
        .status(404)
        .json({ success: false, message: 'WebsiteSettings not found' });
    res.status(200).json({ success: true, settings });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const handleUpdateWebsiteSettings = async (req: Request, res: Response) => {
  try {
    const settings = await updateWebsiteSettings(req.params.id, req.body);
    res.status(200).json({ success: true, settings });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const handleDeleteWebsiteSettings = async (req: Request, res: Response) => {
  try {
    const settings = await deleteWebsiteSettings(req.params.id);
    res.status(200).json({ success: true, settings });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};
