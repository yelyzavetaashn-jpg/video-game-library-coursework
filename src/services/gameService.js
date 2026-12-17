
import * as gameRepository from '../repositories/gameRepository.js';

// Перевірка коректності даних гри
function validateGame(game) {
    const { title, developer, release_date, description } = game;

    if (!title || typeof title !== 'string' || !title.trim()) {
        throw new Error('Game title is required');
    }

    if (!developer || typeof developer !== 'string' || !developer.trim()) {
        throw new Error('Game developer is required');
    }

    if (release_date) {
        const date = new Date(release_date);

        if (Number.isNaN(date.getTime())) {
            throw new Error('Invalid release date');
        }
    }

    if (description !== undefined && typeof description !== 'string') {
        throw new Error('Description must be a string');
    }
}

// Перевірка ID
function validateId(id) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error('Invalid game ID');
    }
}

// Створення гри
export async function createGame(game) {
    validateGame(game);
    return await gameRepository.createGame(game);
}

// Отримання всіх ігор
export async function getAllGames() {
    return await gameRepository.getAllGames();
}

// Отримання гри за ID
export async function getGameById(id) {
    validateId(id);

    const game = await gameRepository.getGameById(id);

    if (!game) {
        throw new Error('Game not found');
    }

    return game;
}

// Оновлення гри
export async function updateGame(id, game) {
    validateId(id);
    validateGame(game);

    const updatedGame = await gameRepository.updateGame(id, game);

    if (!updatedGame) {
        throw new Error('Game not found');
    }

    return updatedGame;
}

// Видалення гри
export async function deleteGame(id) {
    validateId(id);

    const deletedGame = await gameRepository.deleteGame(id);

    if (!deletedGame) {
        throw new Error('Game not found');
    }

    return deletedGame;
}
