
import * as libraryService from '../services/libraryService.js';

// Отримання бібліотеки користувача
export async function getUserLibrary(req, res) {
    try {
        const library = await libraryService.getUserLibrary(req.params.userId);
        res.json(library);
    } catch (error) {
        const status = error.message === 'User not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Отримання всіх ігор користувача
export async function getLibraryGames(req, res) {
    try {
        const games = await libraryService.getLibraryGames(req.params.userId);
        res.json(games);
    } catch (error) {
        const status = error.message === 'User not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Додавання гри до бібліотеки
export async function addGameToLibrary(req, res) {
    try {
        const relation = await libraryService.addGameToLibrary(
            req.params.userId,
            req.body.gameId
        );
        res.status(201).json(relation);
    } catch (error) {
        let status = 400;

        if (error.message.includes('not found')) status = 404;
        if (error.code === '23505') status = 409;

        res.status(status).json({ error: error.message });
    }
}

// Зміна статусу гри
export async function updateGameStatus(req, res) {
    try {
        const relation = await libraryService.updateGameStatus(
            req.params.userId,
            req.params.gameId,
            req.body.status
        );
        res.json(relation);
    } catch (error) {
        const status = error.message.includes('not found') ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Видалення гри з бібліотеки
export async function removeGameFromLibrary(req, res) {
    try {
        const relation = await libraryService.removeGameFromLibrary(
            req.params.userId,
            req.params.gameId
        );

        res.json({
            message: 'Game removed from library successfully',
            relation
        });
    } catch (error) {
        const status = error.message.includes('not found') ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}
