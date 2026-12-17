
import * as gameService from '../services/gameService.js';

// Створення гри
export async function createGame(req, res) {
    try {
        const game = await gameService.createGame(req.body);
        res.status(201).json(game);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

// Отримання всіх ігор
export async function getAllGames(req, res) {
    try {
        const games = await gameService.getAllGames();
        res.json(games);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve games' });
    }
}

// Отримання гри за ID
export async function getGameById(req, res) {
    try {
        const game = await gameService.getGameById(req.params.id);
        res.json(game);
    } catch (error) {
        const status = error.message === 'Game not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Оновлення гри
export async function updateGame(req, res) {
    try {
        const game = await gameService.updateGame(req.params.id, req.body);
        res.json(game);
    } catch (error) {
        const status = error.message === 'Game not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Видалення гри
export async function deleteGame(req, res) {
    try {
        const game = await gameService.deleteGame(req.params.id);
        res.json({
            message: 'Game deleted successfully',
            game
        });
    } catch (error) {
        const status = error.message === 'Game not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}
