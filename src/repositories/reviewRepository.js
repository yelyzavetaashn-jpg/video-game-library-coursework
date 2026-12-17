
import pool from '../config/database.js';

// Створення відгуку
export async function createReview(userId, gameId, rating, comment) {
    const result = await pool.query(
        `INSERT INTO reviews (user_id, game_id, rating, comment)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [userId, gameId, rating, comment]
    );
    return result.rows[0];
}

// Отримання всіх відгуків конкретної гри
export async function getReviewsByGame(gameId) {
    const result = await pool.query(
        `SELECT
            r.*,
            u.username
         FROM reviews r
         JOIN users u ON r.user_id = u.id
         WHERE r.game_id = $1
         ORDER BY r.created_at DESC`,
        [gameId]
    );
    return result.rows;
}

// Отримання всіх відгуків конкретного користувача
export async function getReviewsByUser(userId) {
    const result = await pool.query(
        `SELECT
            r.*,
            g.title AS game_title
         FROM reviews r
         JOIN games g ON r.game_id = g.id
         WHERE r.user_id = $1
         ORDER BY r.created_at DESC`,
        [userId]
    );
    return result.rows;
}

// Отримання відгуку за ID
export async function getReviewById(reviewId) {
    const result = await pool.query(
        `SELECT *
         FROM reviews
         WHERE id = $1`,
        [reviewId]
    );
    return result.rows[0];
}

// Оновлення відгуку
export async function updateReview(reviewId, rating, comment) {
    const result = await pool.query(
        `UPDATE reviews
         SET rating = $2,
             comment = $3,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1
         RETURNING *`,
        [reviewId, rating, comment]
    );
    return result.rows[0];
}

// Видалення відгуку
export async function deleteReview(reviewId) {
    const result = await pool.query(
        `DELETE FROM reviews
         WHERE id = $1
         RETURNING *`,
        [reviewId]
    );
    return result.rows[0];
}
