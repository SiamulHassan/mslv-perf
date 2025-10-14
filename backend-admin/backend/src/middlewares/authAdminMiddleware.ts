import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Admin, AdminRole } from '../models/index.js';

export interface AuthenticatedRequest extends Request {
  admin?: any;
}

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: 'No token provided' });
    }
    //JWT_PRIVATE_KEY

    const decoded = jwt.verify(token, process.env.JWT_PRIVATE_KEY!) as {
      id: string;
    };

    const admin = await Admin.findByPk(decoded.id, {
      include: [
        {
          model: AdminRole,
          as: 'role',
          where: { isActive: true },
        },
      ],
    });

    if (!admin || !admin.roleId) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid token or inactive account' });
    }

    req.admin = admin;

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
};
