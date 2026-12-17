
import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/config/database.js';

const createdUserIds = [];
const createdGameIds = [];

describe('Libraries API', () => {
    let userId;
    let gameId;

    it('should create a user and a game for testing', async () => {
        const userResponse = await request(app)
            .post('/api/users')
            .send({
                username: `library_test_${Date.now()}`,
                email: `library_test_${Date.now()}@example.com`,
                password: 'TestPassword123'
            });

        const gameResponse = await request(app)
            .post('/api/games')
            .send({
                title: 'Library Test Game',
                developer: 'Test Studio'
            });

        expect(userResponse.status).toBe(201);
        expect(gameResponse.status).toBe(201);

        userId = userResponse.body.id;
        gameId = gameResponse.body.id;

        createdUserIds.push(userId);
        createdGameIds.push(gameId);
    });

    it('should return user library', async () => {
        const response = await request(app)
            .get(`/api/users/${userId}/library`);

        expect(response.status).toBe(200);
        expect(response.body.user_id).toBe(userId);
    });

    it('should return all games in user library', async () => {
        const response = await request(app)
            .get(`/api/users/${userId}/library/games`);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should add a game to library', async () => {
        const response = await request(app)
            .post(`/api/users/${userId}/library/games`)
            .send({ gameId });

        expect(response.status).toBe(201);
        expect(response.body.game_id).toBe(gameId);
    });

    it('should reject a duplicate game in library', async () => {
        const response = await request(app)
            .post(`/api/users/${userId}/library/games`)
            .send({ gameId });

        expect(response.status).toBe(409);
    });

    it('should update game status', async () => {
        const response = await request(app)
            .put(`/api/users/${userId}/library/games/${gameId}`)
            .send({ status: 'playing' });

        expect(response.status).toBe(200);
        expect(response.body.status).toBe('playing');
    });

    it('should reject an invalid game status', async () => {
        const response = await request(app)
            .put(`/api/users/${userId}/library/games/${gameId}`)
            .send({ status: 'invalid_status' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid game status');
    });

    it('should remove a game from library', async () => {
        const response = await request(app)
            .delete(`/api/users/${userId}/library/games/${gameId}`);

        expect(response.status).toBe(200);
        expect(response.body.message)
            .toBe('Game removed from library successfully');
    });

    it('should return 404 for a non-existing user', async () => {
        const response = await request(app)
            .get('/api/users/999999/library');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('User not found');
    });
});

afterAll(async () => {
    for (const id of createdUserIds) {
        await pool.query('DELETE FROM users WHERE id = $1', [id]);
    }

    for (const id of createdGameIds) {
        await pool.query('DELETE FROM games WHERE id = $1', [id]);
    }

    await pool.end();
});
