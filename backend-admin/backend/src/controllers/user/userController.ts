// src/controllers/UserController.ts
import { Request, Response } from 'express';
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from '../../services/user/userService.js';

export const handleCreateUser = async (req: Request, res: Response) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ success: true, user });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const handleGetUsers = async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers();
    res.status(200).json({ success: true, users });

    // const {
    //       limit = 10,
    //       offset,
    //       page,
    //       order,
    //       filters,
    //     } = (req as any).pagination;
    //     const { rows: users, count: totalDocs } = await User.findAndCountAll({
    //       include: [
    //         {
    //           model: Role,
    //           as: 'role',
    //         },
    //       ],
    //       limit,
    //       offset,
    //       order,
    //       distinct: true, // Important when using includes to get accurate count
    //     });

    //     res.status(200).json({
    //       success: true,
    //       doc: users,
    //       docsInPage: users.length,
    //       totalDocs,
    //       currentPage: page,
    //       limit: limit,
    //       totalPages: Math.ceil(totalDocs / limit),
    //       appliedFilters: filters,
    //     });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const handleGetUser = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    // console.log('user :::::::::::::::::::::id:', id);
    const user = await getUserById(id);
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: 'User not found' });
    // console.log('user ::::::::::::::::::::::', user);
    res.status(200).json({ success: true, user });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const handleUpdateUser = async (req: Request, res: Response) => {
  try {
    const user = await updateUser(req.params.id, req.body);
    res.status(200).json({ success: true, user });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const handleDeleteUser = async (req: Request, res: Response) => {
  try {
    const user = await deleteUser(Number(req.params.id));
    res.status(200).json({ success: true, user });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
};
