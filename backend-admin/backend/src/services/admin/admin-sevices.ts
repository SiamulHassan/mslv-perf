import { Admin, AdminRole } from '../../models/index.js';

export interface CreateAdminInput {
  name: string;
  email: string;
  password: string;
  roleId: string; // UUID is string now ✅
  username?: string;
  phone?: string;
  github?: string;
  preferences?: any;
}

export const createAdmin = async (input: CreateAdminInput) => {
  // check if email exists
  const existing = await Admin.findOne({ where: { email: input.email } });
  if (existing) throw new Error('Admin with this email already exists');

  // check if role exists
  const role = await AdminRole.findByPk(input.roleId);
  if (!role) throw new Error('Invalid roleId');

  return Admin.create({
    ...input,
    isActive: true,
    isDeleted: false,
  });
};

export const getAllAdmins = async () => {
  const admins = await Admin.findAll({
    include: [{ model: AdminRole, as: 'role' }],
  });
  return admins;
};
