
import express from 'express';

import {
    getUserLibrary,
    getLibraryGames,
    addGameToLibrary,
    updateGameStatus,
    removeGameFromLibrary
} from '../controllers/libraryController.js';

const router = express.Router();

// Отримання бібліотеки користувача
router.get('/users/:userId/library', getUserLibrary);

// Отримання всіх ігор користувача
router.get('/users/:userId/library/games', getLibraryGames);

// Додавання гри до бібліотеки
router.post('/users/:userId/library/games', addGameToLibrary);

// Зміна статусу гри
router.put('/users/:userId/library/games/:gameId', updateGameStatus);

// Видалення гри з бібліотеки
router.delete('/users/:userId/library/games/:gameId', removeGameFromLibrary);

export default router;
