
import express from 'express';
import { checkDatabaseConnection } from './config/database.js';

import userRoutes from './routes/userRoutes.js';
import gameRoutes from './routes/gameRoutes.js';
import genreRoutes from './routes/genreRoutes.js';
import gameGenreRoutes from './routes/gameGenreRoutes.js';
import libraryRoutes from './routes/libraryRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api', gameGenreRoutes);
app.use('/api', libraryRoutes);
app.use('/api', reviewRoutes);

// Перевірка роботи сервера
app.get('/', (req, res) => {
    res.json({
        message: 'Video Game Library API is running'
    });
});

// Перевірка стану сервера та бази даних
app.get('/health', async (req, res) => {
    try {
        await checkDatabaseConnection();
        res.json({ status: 'OK', database: 'connected' });
    } catch (error) {
        res.status(500).json({
            status: 'ERROR',
            database: 'disconnected'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
