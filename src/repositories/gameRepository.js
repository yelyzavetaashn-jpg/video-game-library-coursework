
import pool from '../config/database.js';

// Створення нової гри
export async function createGame(game) {
    const { title, developer, release_date, description } = game;

    const result = await pool.query(
        `INSERT INTO games (title, developer, release_date, description)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [title, developer, release_date || null, description || null]
    );

    return result.rows[0];
}

// Отримання всіх ігор
export async function getAllGames() {
    const result = await pool.query(
        'SELECT * FROM games ORDER BY id'
    );

    return result.rows;
}

// Отримання гри за ID
export async function getGameById(id) {
    const result = await pool.query(
        'SELECT * FROM games WHERE id = $1',
        [id]
    );

    return result.rows[0];
}

// Оновлення інформації про гру
export async function updateGame(id, game) {
    const { title, developer, release_date, description } = game;

    const result = await pool.query(
        `UPDATE games
         SET title = $1,
             developer = $2,
             release_date = $3,
             description = $4
         WHERE id = $5
         RETURNING *`,
        [title, developer, release_date || null, description || null, id]
    );

    return result.rows[0];
}

// Видалення гри
export async function deleteGame(id) {
    const result = await pool.query(
        'DELETE FROM games WHERE id = $1 RETURNING *',
        [id]
    );

    return result.rows[0];
}
