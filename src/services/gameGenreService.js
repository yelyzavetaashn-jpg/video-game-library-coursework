
import * as gameGenreRepository from '../repositories/gameGenreRepository.js';
import * as gameRepository from '../repositories/gameRepository.js';
import * as genreRepository from '../repositories/genreRepository.js';

// Перевірка ID
function validateId(id, fieldName) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error(`Invalid ${fieldName}`);
    }
}

// Додавання жанру до гри
export async function addGenreToGame(gameId, genreId) {
    validateId(gameId, 'game ID');
    validateId(genreId, 'genre ID');

    const game = await gameRepository.getGameById(gameId);

    if (!game) {
        throw new Error('Game not found');
    }

    const genre = await genreRepository.getGenreById(genreId);

    if (!genre) {
        throw new Error('Genre not found');
    }

    return await gameGenreRepository.addGenreToGame(gameId, genreId);
}

// Отримання жанрів гри
export async function getGenresByGame(gameId) {
    validateId(gameId, 'game ID');

    const game = await gameRepository.getGameById(gameId);

    if (!game) {
        throw new Error('Game not found');
    }

    return await gameGenreRepository.getGenresByGame(gameId);
}

// Отримання ігор за жанром
export async function getGamesByGenre(genreId) {
    validateId(genreId, 'genre ID');

    const genre = await genreRepository.getGenreById(genreId);

    if (!genre) {
        throw new Error('Genre not found');
    }

    return await gameGenreRepository.getGamesByGenre(genreId);
}

// Видалення зв'язку
export async function removeGenreFromGame(gameId, genreId) {
    validateId(gameId, 'game ID');
    validateId(genreId, 'genre ID');

    const game = await gameRepository.getGameById(gameId);

    if (!game) {
        throw new Error('Game not found');
    }

    const genre = await genreRepository.getGenreById(genreId);

    if (!genre) {
        throw new Error('Genre not found');
    }

    const relation = await gameGenreRepository.removeGenreFromGame(gameId, genreId);

    if (!relation) {
        throw new Error('Game genre relation not found');
    }

    return relation;
}
