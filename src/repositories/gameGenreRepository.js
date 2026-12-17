
import pool from '../config/database.js';

// Додавання жанру до гри
export async function addGenreToGame(gameId, genreId) {
    const result = await pool.query(
        `INSERT INTO game_genres (game_id, genre_id)
         VALUES ($1, $2)
         RETURNING *`,
        [gameId, genreId]
    );

    return result.rows[0];
}

// Отримання всіх жанрів конкретної гри
export async function getGenresByGame(gameId) {
    const result = await pool.query(
        `SELECT g.*
         FROM genres g
         JOIN game_genres gg ON g.id = gg.genre_id
         WHERE gg.game_id = $1
         ORDER BY g.name`,
        [gameId]
    );

    return result.rows;
}

// Отримання всіх ігор конкретного жанру
export async function getGamesByGenre(genreId) {
    const result = await pool.query(
        `SELECT g.*
         FROM games g
         JOIN game_genres gg ON g.id = gg.game_id
         WHERE gg.genre_id = $1
         ORDER BY g.title`,
        [genreId]
    );

    return result.rows;
}

// Видалення зв'язку між грою та жанром
export async function removeGenreFromGame(gameId, genreId) {
    const result = await pool.query(
        `DELETE FROM game_genres
         WHERE game_id = $1 AND genre_id = $2
         RETURNING *`,
        [gameId, genreId]
    );

    return result.rows[0];
}
