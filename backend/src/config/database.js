require('dotenv').config();
const { Sequelize } = require('sequelize');
const path = require('path');

// Determine if we are using SQLite (default fallback) or Postgres
const isPostgres = process.env.DB_DIALECT === 'postgres';

let sequelize;

if (isPostgres) {
    sequelize = new Sequelize(process.env.DATABASE_URL || {
        database: process.env.DB_NAME,
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        logging: false
    });
} else {
    // SQLite Configuration
    sequelize = new Sequelize({
        dialect: 'sqlite',
        storage: path.join(__dirname, '../../database.sqlite'), // Store in backend root
        logging: false
    });
}

// Test database connection
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log(`✅ Connected to ${isPostgres ? 'PostgreSQL' : 'SQLite'} database successfully.`);
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error);
        process.exit(1);
    }
};

module.exports = { sequelize, testConnection };
