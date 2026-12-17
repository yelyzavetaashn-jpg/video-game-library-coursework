
import * as genreRepository from '../repositories/genreRepository.js';

// Перевірка назви жанру
function validateGenreName(name) {
    if (typeof name !== 'string' || !name.trim()) {
        throw new Error('Genre name is required');
    }

    if (name.trim().length < 2) {
        throw new Error('Genre name must contain at least 2 characters');
    }
}

// Перевірка ID
function validateId(id) {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        throw new Error('Invalid genre ID');
    }
}

// Створення жанру
export async function createGenre(name) {
    validateGenreName(name);
    return await genreRepository.createGenre(name.trim());
}

// Отримання всіх жанрів
export async function getAllGenres() {
    return await genreRepository.getAllGenres();
}

// Отримання жанру за ID
export async function getGenreById(id) {
    validateId(id);

    const genre = await genreRepository.getGenreById(id);

    if (!genre) {
        throw new Error('Genre not found');
    }

    return genre;
}

// Оновлення жанру
export async function updateGenre(id, name) {
    validateId(id);
    validateGenreName(name);

    const genre = await genreRepository.updateGenre(id, name.trim());

    if (!genre) {
        throw new Error('Genre not found');
    }

    return genre;
}

// Видалення жанру
export async function deleteGenre(id) {
    validateId(id);

    const genre = await genreRepository.deleteGenre(id);

    if (!genre) {
        throw new Error('Genre not found');
    }

    return genre;
}
