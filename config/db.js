const { Pool } = require('pg');
require('dotenv').config();
const logger = require('../lib/logger');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

pool.on('connect', () => logger.info('Connected to PostgreSQL successfully.'));
pool.on('error', (err) => logger.error('Unexpected PostgreSQL error', err));

module.exports = pool;
