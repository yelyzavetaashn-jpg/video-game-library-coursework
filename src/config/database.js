
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Створення пулу підключень до PostgreSQL
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

// Перевірка підключення до бази даних
export async function checkDatabaseConnection() {
    const client = await pool.connect();

    try {
        const result = await client.query('SELECT NOW()');
        console.log('Database connected:', result.rows[0].now);
    } finally {
        client.release();
    }
}

export default pool;
