import { Request, Response } from 'express';
import { Admin, AdminRole } from '../../models/index.js';

export const getAdminRoles = async (req: Request, res: Response) => {
  const roles = await AdminRole.findAll();
  res.status(200).json({ message: 'success', roles });
};
export const getAllAdmins = async (req: Request, res: Response) => {
  const admins = await Admin.findAll({
    include: [{ model: AdminRole, as: 'role' }],
  });
  res.status(200).json({ message: 'success', admins });
};
