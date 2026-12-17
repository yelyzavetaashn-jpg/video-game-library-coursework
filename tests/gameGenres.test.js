
import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/config/database.js';

const createdGameIds = [];
const createdGenreIds = [];

describe('Game Genres API', () => {
    let gameId;
    let genreId;

    it('should create a game and a genre for testing', async () => {
        const gameResponse = await request(app)
            .post('/api/games')
            .send({
                title: 'M:N Test Game',
                developer: 'Test Studio'
            });

        const genreResponse = await request(app)
            .post('/api/genres')
            .send({ name: `M:N Test Genre ${Date.now()}` });

        expect(gameResponse.status).toBe(201);
        expect(genreResponse.status).toBe(201);

        gameId = gameResponse.body.id;
        genreId = genreResponse.body.id;

        createdGameIds.push(gameId);
        createdGenreIds.push(genreId);
    });

    it('should add a genre to a game', async () => {
        const response = await request(app)
            .post(`/api/games/${gameId}/genres`)
            .send({ genreId });

        expect(response.status).toBe(201);
        expect(response.body.game_id).toBe(gameId);
        expect(response.body.genre_id).toBe(genreId);
    });

    it('should return genres of a game', async () => {
        const response = await request(app)
            .get(`/api/games/${gameId}/genres`);

        expect(response.status).toBe(200);
        expect(response.body.some(genre => genre.id === genreId)).toBe(true);
    });

    it('should return games of a genre', async () => {
        const response = await request(app)
            .get(`/api/genres/${genreId}/games`);

        expect(response.status).toBe(200);
        expect(response.body.some(game => game.id === gameId)).toBe(true);
    });

    it('should reject a duplicate game-genre relation', async () => {
        const response = await request(app)
            .post(`/api/games/${gameId}/genres`)
            .send({ genreId });

        expect(response.status).toBe(409);
    });

    it('should remove a genre from a game', async () => {
        const response = await request(app)
            .delete(`/api/games/${gameId}/genres/${genreId}`);

        expect(response.status).toBe(200);
        expect(response.body.message)
            .toBe('Genre removed from game successfully');
    });

    it('should return 404 for a non-existing game', async () => {
        const response = await request(app)
            .get('/api/games/999999/genres');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Game not found');
    });

    it('should return 404 for a non-existing genre', async () => {
        const response = await request(app)
            .get('/api/genres/999999/games');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Genre not found');
    });
});

afterAll(async () => {
    for (const gameId of createdGameIds) {
        await pool.query('DELETE FROM games WHERE id = $1', [gameId]);
    }

    for (const genreId of createdGenreIds) {
        await pool.query('DELETE FROM genres WHERE id = $1', [genreId]);
    }

    await pool.end();
});
