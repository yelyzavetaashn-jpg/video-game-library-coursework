import * as reviewService from '../services/reviewService.js';

// Створення відгуку
export async function createReview(req, res) {
    try {
        const { userId } = req.params;
        const { gameId, rating, comment } = req.body;

        const review = await reviewService.createReview(
            userId,
            gameId,
            rating,
            comment
        );

        res.status(201).json(review);
    } catch (error) {
        handleError(res, error);
    }
}

// Отримання відгуків гри
export async function getReviewsByGame(req, res) {
    try {
        const reviews = await reviewService.getReviewsByGame(req.params.gameId);
        res.json(reviews);
    } catch (error) {
        handleError(res, error);
    }
}

// Отримання відгуків користувача
export async function getReviewsByUser(req, res) {
    try {
        const reviews = await reviewService.getReviewsByUser(req.params.userId);
        res.json(reviews);
    } catch (error) {
        handleError(res, error);
    }
}

// Оновлення відгуку
export async function updateReview(req, res) {
    try {
        const { userId, reviewId } = req.params;
        const { rating, comment } = req.body;

        const review = await reviewService.updateReview(
            reviewId,
            userId,
            rating,
            comment
        );

        res.json(review);
    } catch (error) {
        handleError(res, error);
    }
}

// Видалення відгуку
export async function deleteReview(req, res) {
    try {
        const { userId, reviewId } = req.params;

        const review = await reviewService.deleteReview(reviewId, userId);

        res.json({
            message: 'Review deleted successfully',
            review
        });
    } catch (error) {
        handleError(res, error);
    }
}

// Обробка помилок
function handleError(res, error) {
    if (error.code === '23505') {
        return res.status(409).json({ error: 'Review already exists' });
    }

    if (error.message.includes('not found')) {
        return res.status(404).json({ error: error.message });
    }

    if (error.message.includes('only')) {
        return res.status(403).json({ error: error.message });
    }

    res.status(400).json({ error: error.message });
}