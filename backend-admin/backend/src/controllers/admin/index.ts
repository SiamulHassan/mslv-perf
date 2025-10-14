export { handleCreateAdmin } from './createAdmins.js';
export { handleGetAdmins } from './getAdmin.js';
export { default as adminLoginController } from './adminLogin.js';
export { getAdminRoles } from './getAdminRoles.js';
export {
  default as createAdminRole,
  getRole,
  updateRole,
  deleteRole,
  getAvailablePermissions,
} from './adminRoleController.js';

export {updateAdmin,deleteAdmin} from './adminController.js'