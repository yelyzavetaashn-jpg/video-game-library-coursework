
import express from 'express';

import {
    createGenre,
    getAllGenres,
    getGenreById,
    updateGenre,
    deleteGenre
} from '../controllers/genreController.js';

const router = express.Router();

// Створення жанру
router.post('/', createGenre);

// Отримання всіх жанрів
router.get('/', getAllGenres);

// Отримання жанру за ID
router.get('/:id', getGenreById);

// Оновлення жанру
router.put('/:id', updateGenre);

// Видалення жанру
router.delete('/:id', deleteGenre);

export default router;
