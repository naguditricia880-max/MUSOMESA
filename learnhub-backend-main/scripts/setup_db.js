require('dotenv').config();
const fs = require('fs').promises;
const mysql = require('mysql2/promise');

(async () => {
  try {
    const { DB_HOST = 'localhost', DB_USER = 'root', DB_PASSWORD = '', DB_NAME = 'learnhub_db' } = process.env;

    const conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      multipleStatements: false
    });

    const files = [
      './database/temp_setup.sql',
      './database/schema.sql',
      './database/seed.sql'
    ];

    for (const file of files) {
      const sql = await fs.readFile(file, 'utf8');
      const parts = sql.split(';').map(s => s.trim()).filter(Boolean);
      for (const part of parts) {
        try {
          await conn.query(part);
        } catch (err) {
          console.error('Error executing statement from', file);
          console.error(err.message);
          throw err;
        }
      }
    }

    console.log('Database and seed imported successfully.');
    await conn.end();
    process.exit(0);
  } catch (err) {
    console.error('Setup failed:', err.message);
    process.exit(1);
  }
})();
