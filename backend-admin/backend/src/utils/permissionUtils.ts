import { PAGE_PERMISSIONS } from '../constants/permissions.js';

export const hasPermission = (
  userPermissions: string[],
  requiredPermission: string
): boolean => {
  // Super admin has all permissions
  if (userPermissions.includes('ALL') || userPermissions.includes('all')) {
    return true;
  }

  // Check for specific permission
  return userPermissions.includes(requiredPermission);
};

export const hasAnyPermission = (
  userPermissions: string[],
  requiredPermissions: string[]
): boolean => {
  return requiredPermissions.some((permission) =>
    hasPermission(userPermissions, permission)
  );
};

export const getAllPagePermissions = (): string[] => {
  return Object.keys(PAGE_PERMISSIONS);
};

export const validatePermissions = (permissions: string[]): boolean => {
  const validPermissions = ['all', ...getAllPagePermissions()];
  return permissions.every((permission) =>
    validPermissions.includes(permission)
  );
};
