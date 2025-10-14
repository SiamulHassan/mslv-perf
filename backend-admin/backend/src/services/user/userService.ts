// src/services/UserService.ts

import { Role, User } from '../../models/index.js';

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  roleId: string;
  username?: string;
  phone?: string;
  address?: any;
}

export const createUser = async (input: CreateUserInput) => {
  // check if email exists
  const existing = await User.findOne({ where: { email: input.email } });
  if (existing) throw new Error('User with this email already exists');

  // check if role exists
  const role = await Role.findByPk(input.roleId);
  if (!role) throw new Error('Invalid roleId');

  return User.create({
    ...input,
    isActive: true,
    isDeleted: false,
  });
};

export const getAllUsers = async () => {
  return User.findAll({ include: [{ model: Role, as: 'role' }] });
};

export const getUserById = async (id: string) => {
  return User.findByPk(id, { include: [{ model: Role, as: 'role' }] });
};

export const updateUser = async (id: any, data: Partial<CreateUserInput>) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error('User not found');

  await user.update(data);
  return user;
};

export const deleteUser = async (id: number) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error('User not found');

  await user.update({ isDeleted: true, isActive: false });
  return user;
};
