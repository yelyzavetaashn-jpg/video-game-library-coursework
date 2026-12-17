
import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import pool from '../src/config/database.js';

const createdUserIds = [];
const createdGameIds = [];

describe('Reviews API', () => {
    let userId;
    let gameId;
    let reviewId;

    it('should create a user and a game for testing', async () => {
        const userResponse = await request(app)
            .post('/api/users')
            .send({
                username: `review_test_${Date.now()}`,
                email: `review_test_${Date.now()}@example.com`,
                password: 'TestPassword123'
            });

        const gameResponse = await request(app)
            .post('/api/games')
            .send({
                title: 'Review Test Game',
                developer: 'Test Studio'
            });

        expect(userResponse.status).toBe(201);
        expect(gameResponse.status).toBe(201);

        userId = userResponse.body.id;
        gameId = gameResponse.body.id;

        createdUserIds.push(userId);
        createdGameIds.push(gameId);
    });

    it('should create a review', async () => {
        const response = await request(app)
            .post(`/api/users/${userId}/reviews`)
            .send({
                gameId,
                rating: 9,
                comment: 'Great game!'
            });

        expect(response.status).toBe(201);
        expect(response.body.rating).toBe(9);
        expect(response.body.comment).toBe('Great game!');

        reviewId = response.body.id;
    });

    it('should return reviews by game', async () => {
        const response = await request(app)
            .get(`/api/games/${gameId}/reviews`);

        expect(response.status).toBe(200);
        expect(response.body.some(review => review.id === reviewId)).toBe(true);
    });

    it('should return reviews by user', async () => {
        const response = await request(app)
            .get(`/api/users/${userId}/reviews`);

        expect(response.status).toBe(200);
        expect(response.body.some(review => review.id === reviewId)).toBe(true);
    });

    it('should update a review', async () => {
        const response = await request(app)
            .put(`/api/users/${userId}/reviews/${reviewId}`)
            .send({
                rating: 10,
                comment: 'Updated review'
            });

        expect(response.status).toBe(200);
        expect(response.body.rating).toBe(10);
        expect(response.body.comment).toBe('Updated review');
    });

    it('should reject a rating below 1', async () => {
        const response = await request(app)
            .post(`/api/users/${userId}/reviews`)
            .send({ gameId, rating: 0 });

        expect(response.status).toBe(400);
        expect(response.body.error)
            .toBe('Rating must be an integer between 1 and 10');
    });

    it('should reject a rating above 10', async () => {
        const response = await request(app)
            .post(`/api/users/${userId}/reviews`)
            .send({ gameId, rating: 11 });

        expect(response.status).toBe(400);
        expect(response.body.error)
            .toBe('Rating must be an integer between 1 and 10');
    });

    it('should reject a duplicate review', async () => {
        const response = await request(app)
            .post(`/api/users/${userId}/reviews`)
            .send({ gameId, rating: 8 });

        expect(response.status).toBe(409);
        expect(response.body.error).toBe('Review already exists');
    });

    it('should reject updating another user review', async () => {
        const response = await request(app)
            .post('/api/users/1/reviews')
            .send({ gameId, rating: 7 });

        if (response.status === 201) {
            const otherReviewId = response.body.id;

            const updateResponse = await request(app)
                .put(`/api/users/1/reviews/${reviewId}`)
                .send({ rating: 5 });

            expect(updateResponse.status).toBe(403);

            await pool.query(
                'DELETE FROM reviews WHERE id = $1',
                [otherReviewId]
            );
        }
    });

    it('should delete a review', async () => {
        const response = await request(app)
            .delete(`/api/users/${userId}/reviews/${reviewId}`);

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('Review deleted successfully');
    });

    it('should return 404 for a non-existing game', async () => {
        const response = await request(app)
            .get('/api/games/999999/reviews');

        expect(response.status).toBe(404);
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
