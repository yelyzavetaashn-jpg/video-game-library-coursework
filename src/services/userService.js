
import bcrypt from 'bcryptjs';
import * as userRepository from '../repositories/userRepository.js';

// Створення користувача з перевіркою даних
export async function createUser(username, email, password) {
    if (!username || username.trim().length < 3) {
        throw new Error('Username must contain at least 3 characters');
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Invalid email address');
    }

    if (!password || password.length < 8) {
        throw new Error('Password must contain at least 8 characters');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    return await userRepository.createUser(
        username.trim(),
        email.trim().toLowerCase(),
        passwordHash
    );
}

// Отримання всіх користувачів
export async function getAllUsers() {
    return await userRepository.getAllUsers();
}

// Пошук користувача за ID
export async function getUserById(id) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error('Invalid user ID');
    }

    const user = await userRepository.getUserById(Number(id));

    if (!user) {
        throw new Error('User not found');
    }

    return user;
}

// Оновлення користувача
export async function updateUser(id, username, email) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error('Invalid user ID');
    }

    if (!username || username.trim().length < 3) {
        throw new Error('Username must contain at least 3 characters');
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Invalid email address');
    }

    const user = await userRepository.updateUser(
        Number(id),
        username.trim(),
        email.trim().toLowerCase()
    );

    if (!user) {
        throw new Error('User not found');
    }

    return user;
}

// Видалення користувача
export async function deleteUser(id) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error('Invalid user ID');
    }

    const user = await userRepository.deleteUser(Number(id));

    if (!user) {
        throw new Error('User not found');
    }

    return user;
}
