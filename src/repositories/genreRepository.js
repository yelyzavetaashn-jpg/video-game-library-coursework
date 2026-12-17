
import pool from '../config/database.js';

// Створення жанру
export async function createGenre(name) {
    const result = await pool.query(
        `INSERT INTO genres (name)
         VALUES ($1)
         RETURNING *`,
        [name]
    );

    return result.rows[0];
}

// Отримання всіх жанрів
export async function getAllGenres() {
    const result = await pool.query(
        'SELECT * FROM genres ORDER BY id'
    );

    return result.rows;
}

// Отримання жанру за ID
export async function getGenreById(id) {
    const result = await pool.query(
        'SELECT * FROM genres WHERE id = $1',
        [id]
    );

    return result.rows[0];
}

// Оновлення жанру
export async function updateGenre(id, name) {
    const result = await pool.query(
        `UPDATE genres
         SET name = $1
         WHERE id = $2
         RETURNING *`,
        [name, id]
    );

    return result.rows[0];
}

// Видалення жанру
export async function deleteGenre(id) {
    const result = await pool.query(
        'DELETE FROM genres WHERE id = $1 RETURNING *',
        [id]
    );

    return result.rows[0];
}
