
import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/config/database.js';

const createdGenreIds = [];

describe('Genres API', () => {
    it('should return all genres', async () => {
        const response = await request(app).get('/api/genres');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should create a new genre', async () => {
        const response = await request(app)
            .post('/api/genres')
            .send({ name: `Test Genre ${Date.now()}` });

        expect(response.status).toBe(201);
        expect(response.body.name).toContain('Test Genre');

        createdGenreIds.push(response.body.id);
    });

    it('should return a genre by ID', async () => {
        const createResponse = await request(app)
            .post('/api/genres')
            .send({ name: `Search Genre ${Date.now()}` });

        createdGenreIds.push(createResponse.body.id);

        const response = await request(app)
            .get(`/api/genres/${createResponse.body.id}`);

        expect(response.status).toBe(200);
        expect(response.body.name).toBe(createResponse.body.name);
    });

    it('should update a genre', async () => {
        const createResponse = await request(app)
            .post('/api/genres')
            .send({ name: `Old Genre ${Date.now()}` });

        const id = createResponse.body.id;
        createdGenreIds.push(id);

        const response = await request(app)
            .put(`/api/genres/${id}`)
            .send({ name: 'Updated Test Genre' });

        expect(response.status).toBe(200);
        expect(response.body.name).toBe('Updated Test Genre');
    });

    it('should delete a genre', async () => {
        const createResponse = await request(app)
            .post('/api/genres')
            .send({ name: `Delete Genre ${Date.now()}` });

        const id = createResponse.body.id;
        createdGenreIds.push(id);

        const response = await request(app)
            .delete(`/api/genres/${id}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Genre deleted successfully');
    });

    it('should reject an empty genre name', async () => {
        const response = await request(app)
            .post('/api/genres')
            .send({ name: '' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Genre name is required');
    });

    it('should reject a genre name shorter than 2 characters', async () => {
        const response = await request(app)
            .post('/api/genres')
            .send({ name: 'A' });

        expect(response.status).toBe(400);
        expect(response.body.error)
            .toBe('Genre name must contain at least 2 characters');
    });

    it('should reject a duplicate genre name', async () => {
        const name = `Duplicate Genre ${Date.now()}`;

        const firstResponse = await request(app)
            .post('/api/genres')
            .send({ name });

        expect(firstResponse.status).toBe(201);
        createdGenreIds.push(firstResponse.body.id);

        const secondResponse = await request(app)
            .post('/api/genres')
            .send({ name });

        expect(secondResponse.status).toBe(409);
    });

    it('should return 404 for a non-existing genre', async () => {
        const response = await request(app).get('/api/genres/999999');

        expect(response.status).toBe(404);
        expect(response.body.error).toBe('Genre not found');
    });
});

afterAll(async () => {
    for (const id of createdGenreIds) {
        await pool.query('DELETE FROM genres WHERE id = $1', [id]);
    }

    await pool.end();
});
