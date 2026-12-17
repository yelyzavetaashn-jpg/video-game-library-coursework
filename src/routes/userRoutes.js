
import { Router } from 'express';
import {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} from '../controllers/userController.js';

const router = Router();

// Створення користувача
router.post('/', createUser);

// Отримання всіх користувачів
router.get('/', getAllUsers);

// Отримання користувача за ID
router.get('/:id', getUserById);

// Оновлення користувача
router.put('/:id', updateUser);

// Видалення користувача
router.delete('/:id', deleteUser);

export default router;
