import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './authAdminMiddleware.js';
import { hasAnyPermission } from '../utils/permissionUtils.js';

export const requirePermission = (requiredPermissions: string | string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.admin?.role) {
      return res
        .status(401)
        .json({ success: false, message: 'Authentication required' });
    }

    const userPermissions = req.admin.role.permissions;
    const permissionsToCheck = Array.isArray(requiredPermissions)
      ? requiredPermissions
      : [requiredPermissions];

    const hasAccess = hasAnyPermission(userPermissions, permissionsToCheck);

    if (!hasAccess) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions',
        required: permissionsToCheck,
      });
    }

    next();
  };
};

export const requireSuperAdmin = requirePermission('ALL');
