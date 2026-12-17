
import * as userService from '../services/userService.js';

// Створення користувача
export async function createUser(req, res) {
    try {
        const user = await userService.createUser(
            req.body.username,
            req.body.email,
            req.body.password
        );

        res.status(201).json(user);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                error: 'Username or email already exists'
            });
        }

        res.status(400).json({ error: error.message });
    }
}

// Отримання всіх користувачів
export async function getAllUsers(req, res) {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// Отримання користувача за ID
export async function getUserById(req, res) {
    try {
        const user = await userService.getUserById(req.params.id);
        res.json(user);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}

// Оновлення користувача
export async function updateUser(req, res) {
    try {
        const user = await userService.updateUser(
            req.params.id,
            req.body.username,
            req.body.email
        );

        res.json(user);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                error: 'Username or email already exists'
            });
        }

        res.status(400).json({ error: error.message });
    }
}

// Видалення користувача
export async function deleteUser(req, res) {
    try {
        const user = await userService.deleteUser(req.params.id);
        res.json({ message: 'User deleted successfully', user });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}
