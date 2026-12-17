
import * as reviewRepository from '../repositories/reviewRepository.js';
import * as userRepository from '../repositories/userRepository.js';
import * as gameRepository from '../repositories/gameRepository.js';

// Перевірка ID
function validateId(id, fieldName) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error(`Invalid ${fieldName}`);
    }
}

// Перевірка оцінки
function validateRating(rating) {
    if (!Number.isInteger(Number(rating)) ||
        Number(rating) < 1 ||
        Number(rating) > 10) {
        throw new Error('Rating must be an integer between 1 and 10');
    }
}

// Перевірка коментаря
function validateComment(comment) {
    if (comment !== undefined &&
        comment !== null &&
        typeof comment !== 'string') {
        throw new Error('Comment must be a string');
    }
}

// Створення відгуку
export async function createReview(userId, gameId, rating, comment = null) {
    validateId(userId, 'user ID');
    validateId(gameId, 'game ID');
    validateRating(rating);
    validateComment(comment);

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    const game = await gameRepository.getGameById(gameId);
    if (!game) throw new Error('Game not found');

    return await reviewRepository.createReview(
        userId,
        gameId,
        Number(rating),
        comment ?? null
    );
}

// Отримання відгуків гри
export async function getReviewsByGame(gameId) {
    validateId(gameId, 'game ID');

    const game = await gameRepository.getGameById(gameId);
    if (!game) throw new Error('Game not found');

    return await reviewRepository.getReviewsByGame(gameId);
}

// Отримання відгуків користувача
export async function getReviewsByUser(userId) {
    validateId(userId, 'user ID');

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    return await reviewRepository.getReviewsByUser(userId);
}

// Оновлення відгуку
export async function updateReview(reviewId, userId, rating, comment) {
    validateId(reviewId, 'review ID');
    validateId(userId, 'user ID');
    validateRating(rating);
    validateComment(comment);

    const review = await reviewRepository.getReviewById(reviewId);
    if (!review) throw new Error('Review not found');

    if (Number(review.user_id) !== Number(userId)) {
        throw new Error('You can only update your own review');
    }

    return await reviewRepository.updateReview(
        reviewId,
        Number(rating),
        comment ?? null
    );
}

// Видалення відгуку
export async function deleteReview(reviewId, userId) {
    validateId(reviewId, 'review ID');
    validateId(userId, 'user ID');

    const review = await reviewRepository.getReviewById(reviewId);
    if (!review) throw new Error('Review not found');

    if (Number(review.user_id) !== Number(userId)) {
        throw new Error('You can only delete your own review');
    }

    return await reviewRepository.deleteReview(reviewId);
}
