import express from 'express';
import {getUsers, getUserById, postUser, updateUserById, deleteUser} from '../controllers/userController.js'

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', postUser);
router.put('/:id', updateUserById);
router.delete('/:id', deleteUser);

export default router;