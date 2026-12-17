
import express from 'express';

import {
    addGenreToGame,
    getGenresByGame,
    getGamesByGenre,
    removeGenreFromGame
} from '../controllers/gameGenreController.js';

const router = express.Router();

// Додавання жанру до гри
router.post('/games/:gameId/genres', addGenreToGame);

// Отримання жанрів конкретної гри
router.get('/games/:gameId/genres', getGenresByGame);

// Отримання всіх ігор конкретного жанру
router.get('/genres/:genreId/games', getGamesByGenre);

// Видалення жанру з гри
router.delete('/games/:gameId/genres/:genreId', removeGenreFromGame);

export default router;
