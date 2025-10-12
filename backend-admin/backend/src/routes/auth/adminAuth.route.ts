import { Router } from 'express';
import {
  adminLoginController,
  handleCreateAdmin,
  createAdminRole,
  getAdminRoles,
  getAvailablePermissions,
  getRole,
  updateRole,
  deleteRole,
  updateAdmin,
  deleteAdmin,
} from '../../controllers/index.js';
import { authenticate } from '../../middlewares/authAdminMiddleware.js';
import { requirePermission } from '../../middlewares/permissionMiddleware.js';
import { getAllAdmins } from '../../controllers/admin/getAdminRoles.js';

const router = Router();
router.post('/register', handleCreateAdmin);
router.post('/auth/login', adminLoginController);
router.put('/update/:id', updateAdmin);
router.delete('/delete/:id', deleteAdmin);

// roles
//authentication is required for all routes
router.use(authenticate);
router.post(
  '/roles',
  requirePermission('user_management_roles'),
  createAdminRole
);
router.get('/roles', requirePermission('user_management_roles'), getAdminRoles);
router.get(
  '/permissions',
  requirePermission('user_management_roles'),
  getAvailablePermissions
);
router.get('/', getAllAdmins);
router.get('/:id', getRole);
router.put('/:id', requirePermission('user_management_roles'), updateRole);
router.delete('/:id', requirePermission('user_management_roles'), deleteRole);
export default router;
