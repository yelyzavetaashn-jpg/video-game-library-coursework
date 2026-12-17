
import express from 'express';

import {
    createGame,
    getAllGames,
    getGameById,
    updateGame,
    deleteGame
} from '../controllers/gameController.js';

const router = express.Router();

// Створення гри
router.post('/', createGame);

// Отримання всіх ігор
router.get('/', getAllGames);

// Отримання гри за ID
router.get('/:id', getGameById);

// Оновлення гри
router.put('/:id', updateGame);

// Видалення гри
router.delete('/:id', deleteGame);

export default router;
