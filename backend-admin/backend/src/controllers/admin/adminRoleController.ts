import { Request, Response } from 'express';
import { Admin, AdminRole } from '../../models/index.js';
import { validatePermissions } from '../../utils/permissionUtils.js';
import { AuthenticatedRequest } from '../../middlewares/authAdminMiddleware.js';
import { PAGE_PERMISSIONS } from '../../constants/permissions.js';
const createAdminRole = async (req: Request, res: Response) => {
  try {
    const { name, permissions } = req.body;
    if (
      !name ||
      !permissions ||
      !Array.isArray(permissions) ||
      permissions.length === 0
    ) {
      return res
        .status(400)
        .json({ message: 'Name and at least one permission is required' });
    }
    // validate permissions
    if (!validatePermissions(permissions)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid permissions provided',
      });
    }
    const existingRole = await AdminRole.findOne({ where: { name } });
    if (existingRole) {
      return res
        .status(400)
        .json({ message: 'Role with this name already exists' });
    }

    const newRole = await AdminRole.create({
      name,
      permissions,
      isActive: true,
    });
    res.status(201).json({ success: true, role: newRole });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export default createAdminRole;
export const getRole = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const role = await AdminRole.findByPk(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: 'Role not found',
      });
    }

    res.status(200).json({
      success: true,
      role,
    });
  } catch (error) {
    console.error('Get role error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const updateRole = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, permissions, isActive } = req.body;

    const role = await AdminRole.findByPk(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: 'Role not found',
      });
    }

    // Validation
    if (name && !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Role name cannot be empty',
      });
    }

    if (
      permissions &&
      (!Array.isArray(permissions) || permissions.length === 0)
    ) {
      return res.status(400).json({
        success: false,
        message: 'At least one permission is required',
      });
    }

    if (permissions && !validatePermissions(permissions)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid permissions provided',
      });
    }

    // Check if new name already exists (excluding current role)
    if (name && name.trim() !== role.name) {
      const existingRole = await AdminRole.findOne({
        where: {
          name: name.trim(),
          id: { $ne: id },
        },
      });
      if (existingRole) {
        return res.status(400).json({
          success: false,
          message: 'Role name already exists',
        });
      }
    }

    // Update role
    if (name !== undefined) role.name = name.trim();
    if (permissions !== undefined) role.permissions = permissions;
    if (isActive !== undefined) role.isActive = isActive;

    await role.save();

    res.json({
      success: true,
      role,
      message: 'Role updated successfully',
    });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const deleteRole = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const role = await AdminRole.findByPk(id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: 'Role not found',
      });
    }

    // Check if role is being used by any admin
    const adminCount = await Admin.count({
      where: { roleId: id, isDeleted: false },
    });

    if (adminCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete role. It is currently assigned to ${adminCount} admin(s)`,
      });
    }

    await role.destroy();

    res.json({
      success: true,
      message: 'Role deleted successfully',
    });
  } catch (error) {
    console.error('Delete role error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
export const getAvailablePermissions = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const permissions = Object.entries(PAGE_PERMISSIONS).map(
      ([key, label]) => ({
        key,
        label,
        description: `Access to ${label} page`,
      })
    );

    res.json({
      success: true,
      data: {
        all: {
          key: 'all',
          label: 'Super Admin',
          description: 'Full access to all pages and features',
        },
        pages: permissions,
      },
    });
  } catch (error) {
    console.error('Get permissions error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

// const createAdminRole = async (req: Request, res: Response) => {
//   try {
//     const { name, permissions } = req.body;
//     if (!name || !permissions) {
//       return res
//         .status(400)
//         .json({ message: 'Name and permissions are required' });
//     }

//     const existingRole = await AdminRole.findOne({ where: { name } });
//     if (existingRole) {
//       return res
//         .status(400)
//         .json({ message: 'Role with this name already exists' });
//     }

//     const newRole = await AdminRole.create({
//       name,
//       permissions,
//       isActive: true,
//     });
//     res.status(201).json({ success: true, role: newRole });
//   } catch (err: any) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export default createAdminRole;
