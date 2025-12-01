import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

export const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'parqueadero',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

(async () => {
  try {
    const conn = await db.getConnection();
    console.log('Conectado a la base de datos MySQL');
    conn.release();
  } catch (err) {
    console.error('Error al conectar a la base de datos:', err.message);
  }
})();

export default db;