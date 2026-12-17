
import pool from '../config/database.js';

// Отримання бібліотеки користувача
export async function getLibraryByUserId(userId) {
    const result = await pool.query(
        `SELECT *
         FROM libraries
         WHERE user_id = $1`,
        [userId]
    );
    return result.rows[0];
}

// Отримання всіх ігор із бібліотеки
export async function getLibraryGames(userId) {
    const result = await pool.query(
        `SELECT
            g.*,
            lg.status,
            lg.added_at
         FROM library_games lg
         JOIN libraries l ON lg.library_id = l.id
         JOIN games g ON lg.game_id = g.id
         WHERE l.user_id = $1
         ORDER BY lg.added_at DESC`,
        [userId]
    );
    return result.rows;
}

// Додавання гри до бібліотеки
export async function addGameToLibrary(libraryId, gameId) {
    const result = await pool.query(
        `INSERT INTO library_games (library_id, game_id)
         VALUES ($1, $2)
         RETURNING *`,
        [libraryId, gameId]
    );
    return result.rows[0];
}

// Зміна статусу гри
export async function updateGameStatus(libraryId, gameId, status) {
    const result = await pool.query(
        `UPDATE library_games
         SET status = $3
         WHERE library_id = $1 AND game_id = $2
         RETURNING *`,
        [libraryId, gameId, status]
    );
    return result.rows[0];
}

// Видалення гри з бібліотеки
export async function removeGameFromLibrary(libraryId, gameId) {
    const result = await pool.query(
        `DELETE FROM library_games
         WHERE library_id = $1 AND game_id = $2
         RETURNING *`,
        [libraryId, gameId]
    );
    return result.rows[0];
}
