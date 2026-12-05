/**
 * DESIGN PATTERN: Singleton Pattern
 * Instantiates and exports a single shared Sequelize connection pool instance
 * across the entire backend lifecycle. This prevents connection exhaustion
 * in PostgreSQL and ensures consistent database configuration.
 */

const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'skill_swap_db',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false,
  }
);

module.exports = sequelize;
