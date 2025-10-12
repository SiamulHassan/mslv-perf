// src/controllers/AdminController.ts
import { Request, Response } from 'express';
import { createAdmin } from '../../services/admin/admin-sevices.js';

export const handleCreateAdmin = async (req: Request, res: Response) => {
  try {
    const admin = await createAdmin(req.body);
    res.status(201).json({ success: true, admin });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};
