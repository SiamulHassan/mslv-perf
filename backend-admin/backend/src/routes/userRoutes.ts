import { Router } from 'express';
import { loginController, registerController } from '../controllers/index.js';
import createUserRole from '../controllers/user/userRoleController.js';
import { handleGetUser, handleGetUsers, handleUpdateUser } from '../controllers/user/userController.js';

const router = Router();
router.post('/register', registerController);
router.post('/login', loginController);
router.post('/roles', createUserRole);
router.get('/', handleGetUsers);

router.get('/:id', handleGetUser);
router.put('/:id', handleUpdateUser);
// router.get('/:id', authMiddleware, getUserController);
export default router;
