import { db } from '../config/db.js';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();

const seed = async () => {
  try {
    const username = process.env.SEED_ADMIN_USER || 'admin';
    const password = process.env.SEED_ADMIN_PASS || 'Admin123!';
    const [exists] = await db.query('SELECT id FROM usuarios WHERE usuario = ?', [username]);
    if(exists.length){
      console.log('Admin already exists');
      process.exit(0);
    }
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO usuarios (nombre, usuario, password, rol) VALUES (?, ?, ?, ?)',
      ['Administrador', username, hash, 'admin']
    );
    console.log('Admin user created with id', result.insertId);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();