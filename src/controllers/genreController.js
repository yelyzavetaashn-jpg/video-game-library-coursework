
import * as genreService from '../services/genreService.js';

// Створення жанру
export async function createGenre(req, res) {
    try {
        const genre = await genreService.createGenre(req.body.name);
        res.status(201).json(genre);
    } catch (error) {
        const status = error.code === '23505' ? 409 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Отримання всіх жанрів
export async function getAllGenres(req, res) {
    try {
        const genres = await genreService.getAllGenres();
        res.json(genres);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve genres' });
    }
}

// Отримання жанру за ID
export async function getGenreById(req, res) {
    try {
        const genre = await genreService.getGenreById(req.params.id);
        res.json(genre);
    } catch (error) {
        const status = error.message === 'Genre not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}

// Оновлення жанру
export async function updateGenre(req, res) {
    try {
        const genre = await genreService.updateGenre(
            req.params.id,
            req.body.name
        );

        res.json(genre);
    } catch (error) {
        const status = error.code === '23505'
            ? 409
            : error.message === 'Genre not found' ? 404 : 400;

        res.status(status).json({ error: error.message });
    }
}

// Видалення жанру
export async function deleteGenre(req, res) {
    try {
        const genre = await genreService.deleteGenre(req.params.id);

        res.json({
            message: 'Genre deleted successfully',
            genre
        });
    } catch (error) {
        const status = error.message === 'Genre not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
}
