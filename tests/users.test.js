
import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/config/database.js';

const createdUserIds = [];

describe('Users API', () => {
    it('should return all users', async () => {
        const response = await request(app)
            .get('/api/users');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should create a new user', async () => {
        const uniqueEmail = `test_${Date.now()}@example.com`;

        const response = await request(app)
            .post('/api/users')
            .send({
                username: 'test_user',
                email: uniqueEmail,
                password: 'TestPassword123'
            });

        expect(response.status).toBe(201);
        expect(response.body.username).toBe('test_user');
        expect(response.body.email).toBe(uniqueEmail);
        expect(response.body).not.toHaveProperty('password_hash');

        createdUserIds.push(response.body.id);
    });

    it('should reject a username shorter than 3 characters', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({
                username: 'ab',
                email: `short_${Date.now()}@example.com`,
                password: 'TestPassword123'
            });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe(
            'Username must contain at least 3 characters'
        );
    });

    it('should reject an invalid email', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({
                username: 'valid_user',
                email: 'invalid-email',
                password: 'TestPassword123'
            });

        expect(response.status).toBe(400);
        expect(response.body.error).toBe('Invalid email address');
    });

    it('should reject a duplicate email', async () => {
        const email = `duplicate_${Date.now()}@example.com`;

        const firstResponse = await request(app)
            .post('/api/users')
            .send({
                username: 'duplicate_one',
                email,
                password: 'TestPassword123'
            });

        expect(firstResponse.status).toBe(201);
        createdUserIds.push(firstResponse.body.id);

        const secondResponse = await request(app)
            .post('/api/users')
            .send({
                username: 'duplicate_two',
                email,
                password: 'TestPassword123'
            });

        expect(secondResponse.status).toBe(409);
        expect(secondResponse.body.error).toBe(
            'Username or email already exists'
        );
    });
});

afterAll(async () => {
    for (const id of createdUserIds) {
        await pool.query('DELETE FROM users WHERE id = $1', [id]);
    }

    await pool.end();
});
