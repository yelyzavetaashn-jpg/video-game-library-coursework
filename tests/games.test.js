
import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/config/database.js';

const createdGameIds = [];

describe('Games API', () => {
    it('should return all games', async () => {
        const response = await request(app).get('/api/games');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should create a new game', async () => {
        const response = await request(app).post('/api/games').send({
            title: 'Test Game',
            developer: 'Test Studio',
            release_date: '2025-01-15',
            description: 'Game created for testing'
        });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe('Test Game');
        expect(response.body.developer).toBe('Test Studio');

        createdGameIds.push(response.body.id);
    });

    it('should return a game by ID', async () => {
        const response = await request(app).post('/api/games').send({
            title: 'Game For Search',
            developer: 'Test Studio'
        });

        createdGameIds.push(response.body.id);

        const gameResponse = await request(app)
            .get(`/api/games/${response.body.id}`);

        expect(gameResponse.status).toBe(200);
        expect(gameResponse.body.title).toBe('Game For Search');
    });

    it('should update a game', async () => {
        const createResponse = await request(app).post('/api/games').send({
            title: 'Old Title',
            developer: 'Test Studio'
        });

        const id = createResponse.body.id;
        createdGameIds.push(id);

        const updateResponse = await request(app)
            .put(`/api/games/${id}`)
            .send({
                title: 'Updated Title',
                developer: 'Updated Studio',
                description: 'Updated description'
            });

        expect(updateResponse.status).toBe(200);
        expect(updateResponse.body.title).toBe('Updated Title');
        expect(updateResponse.body.developer).toBe('Updated Studio');
    });

    it('should delete a game', async () => {
        const createResponse = await request(app).post('/api/games').send({
            title: 'Game To Delete',
            developer: 'Test Studio'
        });

        const id = createResponse.body.id;
        createdGameIds.push(id);

        const deleteResponse = await request(app)
            .delete(`/api/games/${id}`);

        expect(deleteResponse.status).toBe(200);
        expect(deleteResponse.body.message).toBe('Game deleted successfully');
    });

    it('should reject a game without a title', async () => {
        const response = await request(app).post('/api/games').send({
            developer: 'Test Studio'
        });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Game title is required');
    });

    it('should reject a game without a developer', async () => {
        const response = await request(app).post('/api/games').send({
            title: 'Test Game'
        });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Game developer is required');
    });

    it('should return 404 for a non-existing game', async () => {
        const response = await request(app).get('/api/games/999999');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Game not found');
    });
});

afterAll(async () => {
    for (const id of createdGameIds) {
        await pool.query('DELETE FROM games WHERE id = $1', [id]);
    }

    await pool.end();
});
