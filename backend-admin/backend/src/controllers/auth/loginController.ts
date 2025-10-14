// src/controllers/auth/loginController.ts
import { Request, Response } from 'express';
import Joi from 'joi';
import bcrypt from 'bcrypt';
import { Role } from '../../models/role/index.js';
import { User } from '../../models/index.js';

type RequestType = Request & { body: any };

const loginController = async (
  req: RequestType,
  res: Response
): Promise<Response> => {
  try {
    const { error } = validate(req.body);
    if (error)
      return res.status(400).json({ message: error.details[0].message });

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({
      where: { email },
      //   include: [{ model: Role, as: 'role' }], // adjust association alias if different
    });

    if (!user) {
      return res.status(400).json({
        status: 'error',
        message: 'This email is not yet registered',
      });
    }

    if (!user.isActive) {
      return res.status(400).json({
        status: 'error',
        message: 'Your account is deactivated, please contact support',
      });
    }
    if (!user.password) {
      console.error(`User ${user.id} has no password set in the database`);
      return res.status(500).json({
        status: 'error',
        message: 'User account is misconfigured',
      });
    }
    console.log('plain pass:', password);
    console.log('user password:', user.password);

    // Compare password
    const validPassword = await bcrypt.compare(password.trim(), user.password);
    console.log('vaild pass:', validPassword);
    if (!validPassword) {
      return res
        .status(400)
        .json({ status: 'error', message: 'Incorrect password' });
    }

    // Generate JWT
    const token: string = user.generateAuthToken();

    return res.status(200).json({ token: `Bearer ${token}`, id: user.id });
  } catch (e: any) {
    return res.status(500).send({ status: 'error', message: e.message });
  }
};

// Validation schema
function validate(data: any): Joi.ValidationResult {
  const schema = Joi.object({
    email: Joi.string().max(255).required().email().messages({
      'any.required': 'Email is required',
      'string.email': 'Invalid Email, please enter a valid email address',
    }),
    lead: Joi.string().allow(null, ''),
    from: Joi.string().allow(null, ''),
    password: Joi.string().min(8).max(255).required().messages({
      'string.min': 'Password must be 8 characters long',
      'any.required': 'Password is required',
    }),
  });
  return schema.validate(data);
}

export default loginController;
