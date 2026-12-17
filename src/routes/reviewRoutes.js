import { Router } from 'express';

import {
    createReview,
    getReviewsByGame,
    getReviewsByUser,
    updateReview,
    deleteReview
} from '../controllers/reviewController.js';

const router = Router();

// Відгуки конкретної гри
router.get('/games/:gameId/reviews', getReviewsByGame);

// Відгуки конкретного користувача
router.get('/users/:userId/reviews', getReviewsByUser);

// Створення відгуку
router.post('/users/:userId/reviews', createReview);

// Оновлення відгуку
router.put('/users/:userId/reviews/:reviewId', updateReview);

// Видалення відгуку
router.delete('/users/:userId/reviews/:reviewId', deleteReview);

export default router;