
import * as libraryRepository from '../repositories/libraryRepository.js';
import * as userRepository from '../repositories/userRepository.js';
import * as gameRepository from '../repositories/gameRepository.js';

const VALID_STATUSES = ['backlog', 'playing', 'completed', 'dropped'];

// Перевірка ID
function validateId(id, fieldName) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error(`Invalid ${fieldName}`);
    }
}

// Отримання бібліотеки користувача
export async function getUserLibrary(userId) {
    validateId(userId, 'user ID');

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    return await libraryRepository.getLibraryByUserId(userId);
}

// Отримання всіх ігор користувача
export async function getLibraryGames(userId) {
    validateId(userId, 'user ID');

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    return await libraryRepository.getLibraryGames(userId);
}

// Додавання гри до бібліотеки
export async function addGameToLibrary(userId, gameId) {
    validateId(userId, 'user ID');
    validateId(gameId, 'game ID');

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    const game = await gameRepository.getGameById(gameId);
    if (!game) throw new Error('Game not found');

    const library = await libraryRepository.getLibraryByUserId(userId);
    if (!library) throw new Error('Library not found');

    return await libraryRepository.addGameToLibrary(library.id, gameId);
}

// Зміна статусу гри
export async function updateGameStatus(userId, gameId, status) {
    validateId(userId, 'user ID');
    validateId(gameId, 'game ID');

    if (!VALID_STATUSES.includes(status)) {
        throw new Error('Invalid game status');
    }

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    const library = await libraryRepository.getLibraryByUserId(userId);
    if (!library) throw new Error('Library not found');

    const relation = await libraryRepository.updateGameStatus(
        library.id,
        gameId,
        status
    );

    if (!relation) throw new Error('Game not found in library');

    return relation;
}

// Видалення гри з бібліотеки
export async function removeGameFromLibrary(userId, gameId) {
    validateId(userId, 'user ID');
    validateId(gameId, 'game ID');

    const user = await userRepository.getUserById(userId);
    if (!user) throw new Error('User not found');

    const library = await libraryRepository.getLibraryByUserId(userId);
    if (!library) throw new Error('Library not found');

    const relation = await libraryRepository.removeGameFromLibrary(
        library.id,
        gameId
    );

    if (!relation) throw new Error('Game not found in library');

    return relation;
}
