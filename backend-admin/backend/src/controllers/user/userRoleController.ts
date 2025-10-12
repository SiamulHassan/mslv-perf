import { Request, Response } from 'express';
import { Role } from '../../models/index.js';
const createUserRole = async (req: Request, res: Response) => {
  try {
    const { name, permissions } = req.body;
    if (!name || !permissions) {
      return res
        .status(400)
        .json({ message: 'Name and permissions are required' });
    }

    const existingRole = await Role.findOne({ where: { name } });
    if (existingRole) {
      return res
        .status(400)
        .json({ message: 'Role with this name already exists' });
    }

    const newRole = await Role.create({
      name,
      permissions,
      isActive: true,
    });
    res.status(201).json({ success: true, role: newRole });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export default createUserRole;