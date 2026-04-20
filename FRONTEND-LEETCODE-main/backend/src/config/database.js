const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

// Determine mode: if DB_HOST env is set (Docker / real PG), use postgres.
// Otherwise fallback to a local SQLite file so the app works without any external services.
const usePostgres = !!process.env.DB_HOST;

let sequelize;

if (usePostgres) {
  sequelize = new Sequelize(
    process.env.DB_NAME || 'assessment_engine',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'postgres',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      dialect: 'postgres',
      logging: false,
    }
  );
} else {
  const dbPath = path.resolve(__dirname, '..', '..', 'data', 'assessment_engine.sqlite');
  // Ensure the data directory exists
  const fs = require('fs');
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: dbPath,
    logging: false,
  });
  console.log(`[DB] Using local SQLite database at ${dbPath}`);
}

module.exports = sequelize;
