import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const { Pool, types } = pkg;

// Return DATE columns as plain 'YYYY-MM-DD' text instead of a JavaScript Date,
// so the date shown is exactly the date saved (no time zone shifts).
types.setTypeParser(1082, (value) => value);

// Use DATABASE_URL when hosted (e.g. Neon/Render), otherwise the local settings from .env
const pool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
        max: 10,
        idleTimeoutMillis: 30000
    })
    : new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT || 5432),
        max: 10,
        idleTimeoutMillis: 30000
    });

pool.on('error', (err) => {
    console.error("unexpected database error: ", err);
});

export default pool;
