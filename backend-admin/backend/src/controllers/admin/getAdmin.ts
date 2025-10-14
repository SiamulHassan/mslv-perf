import { Request, Response } from 'express';
import { getAllAdmins } from '../../services/admin/admin-sevices.js';
export const handleGetAdmins = async (req: Request, res: Response) => {
  try {
    const admins = await getAllAdmins();
    res.status(200).json({ success: true, admins });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
