
import * as gameGenreService from '../services/gameGenreService.js';

// Додавання жанру до гри
export async function addGenreToGame(req, res) {
    try {
        const relation = await gameGenreService.addGenreToGame(
            req.params.gameId,
            req.body.genreId
        );

        res.status(201).json(relation);
    } catch (error) {
        let status = 400;

        if (error.code === '23505') status = 409;
        if (error.code === '23503') status = 404;

        res.status(status).json({ error: error.message });
    }
}

// Отримання жанрів гри
export async function getGenresByGame(req, res) {
    try {
        const genres = await gameGenreService.getGenresByGame(
            req.params.gameId
        );

        res.json(genres);
    } catch (error) {
        const status = error.message === 'Game not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Отримання ігор за жанром
export async function getGamesByGenre(req, res) {
    try {
        const games = await gameGenreService.getGamesByGenre(
            req.params.genreId
        );

        res.json(games);
    } catch (error) {
        const status = error.message === 'Genre not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Видалення зв'язку
export async function removeGenreFromGame(req, res) {
    try {
        const relation = await gameGenreService.removeGenreFromGame(
            req.params.gameId,
            req.params.genreId
        );

        res.json({
            message: 'Genre removed from game successfully',
            relation
        });
    } catch (error) {
        const status = error.message.includes('not found') ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}
