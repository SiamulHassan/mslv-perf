// src/controllers/auth/registerController.ts
import { Request, Response } from 'express';
import Joi from 'joi';
import bcrypt from 'bcrypt';
import { Role, User } from '../../models/index.js';

type RequestType = Request & { body: any };

const registerController = async (
  req: RequestType,
  res: Response
): Promise<Response> => {
  // const { error } = validate(req.body);
  // if (error) {
  //   return res.status(400).json({ message: error.details[0].message });
  // }

  const { name, email, password, confirm, phone, address, roleId } = req.body;
  console.log('confirm', req.body);
  // if (password !== confirm) {
  //   return res.status(400).json({ message: 'Passwords do not match' });
  // }

  try {
    // Check if user already exists
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res
        .status(400)
        .json({ message: 'This email is already registered' });
    }

    // Optional: check role exists
    // const role = await Role.findByPk(roleId);
    // if (!role) {
    //   return res.status(400).json({ message: 'Role does not  exists' });
    // }

    if (password) {
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      let finalRoleId = roleId;
      if (!finalRoleId) {
        const customerRole = await Role.findOne({
          where: { name: 'customer' },
        });
        if (!customerRole) {
          return res.status(500).json({ message: 'Default role not found' });
        }
        finalRoleId = customerRole.id;
      }

      const newUser = await User.create({
        name,
        email,
        phone,
        password: hashedPassword,
        roleId: finalRoleId,
        address,
        isActive: true,
        isDeleted: false,
      });

      // Generate JWT
      const token = newUser.generateAuthToken();

      return res
        .status(201)
        .header('x-auth-token', token)
        .json({
          token: `Bearer ${token}`,
          user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            roleId: newUser.roleId,
          },
        });
    } else {
      const existing = await User.findOne({ where: { email } });
      if (existing) {
        return res
          .status(400)
          .json({ message: 'This email is already registered' });
      }
      let finalRoleId = roleId;
      if (!finalRoleId) {
        const customerRole = await Role.findOne({
          where: { name: 'customer' },
        });
        if (!customerRole) {
          return res.status(500).json({ message: 'Default role not found' });
        }
        finalRoleId = customerRole.id;
      }

      const newUser = await User.create({
        name,
        email,
        phone,
        address,
        roleId: finalRoleId,
        isActive: true,
        isDeleted: false,
      });
      res.status(201).json({ success: true, user: newUser });
    }
  } catch (e: any) {
    return res.status(500).json({ message: e.message });
  }
  return res.status(500).json({ message: 'Unexpected error' });
};

// Joi Validation Schema
function validate(data: any): Joi.ValidationResult {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().max(255).required().email().messages({
      'any.required': 'Email is required',
      'string.email': 'Invalid Email, please enter a valid email address',
    }),
    password: Joi.string().min(6).max(255).required().messages({
      'any.required': 'Password is required',
      'string.min': 'Password must be 6 characters long',
    }),
    // confirm: Joi.ref('password'),
    roleId: Joi.number(), // Postgres role relation
    phone: Joi.string().min(11).allow(null, ''),
  });
  return schema.validate(data);
}

export default registerController;
