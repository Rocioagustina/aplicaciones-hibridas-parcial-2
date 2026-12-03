import express from 'express';
import {getUsers, getUserById, postUser, updateUserById, deleteUser} from '../controllers/userController.js'
import authMiddleware from '../middlewares/authMiddleware.js'
import roleMiddleware from '../middlewares/roleMiddleware.js'

const router = express.Router();

router.get('/',       authMiddleware, roleMiddleware, getUsers);
router.get('/:id',    authMiddleware, roleMiddleware, getUserById);
router.post('/',      authMiddleware, roleMiddleware, postUser);
router.put('/:id',    authMiddleware, roleMiddleware, updateUserById);
router.delete('/:id', authMiddleware, roleMiddleware, deleteUser);

export default router;