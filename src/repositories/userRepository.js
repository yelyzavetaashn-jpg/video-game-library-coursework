
import pool from '../config/database.js';

// Створення користувача
export async function createUser(username, email, passwordHash) {
    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, username, email, created_at`,
        [username, email, passwordHash]
    );

    return result.rows[0];
}

// Отримання всіх користувачів
export async function getAllUsers() {
    const result = await pool.query(
        `SELECT id, username, email, created_at
         FROM users
         ORDER BY id`
    );

    return result.rows;
}

// Пошук користувача за ID
export async function getUserById(id) {
    const result = await pool.query(
        `SELECT id, username, email, created_at
         FROM users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
}

// Оновлення даних користувача
export async function updateUser(id, username, email) {
    const result = await pool.query(
        `UPDATE users
         SET username = $1, email = $2
         WHERE id = $3
         RETURNING id, username, email, created_at`,
        [username, email, id]
    );

    return result.rows[0];
}

// Видалення користувача
export async function deleteUser(id) {
    const result = await pool.query(
        `DELETE FROM users
         WHERE id = $1
         RETURNING id`,
        [id]
    );

    return result.rows[0];
}
