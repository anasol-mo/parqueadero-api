import { db } from '../config/db.js';
import bcrypt from 'bcrypt';

export const createUser = async ({ nombre, usuario, password, rol }) => {
  const [exists] = await db.query('SELECT id FROM usuarios WHERE usuario = ?', [usuario]);
  if(exists.length) throw Object.assign(new Error('Usuario ya existe'), { status: 400 });
  const hash = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    'INSERT INTO usuarios (nombre, usuario, password, rol) VALUES (?, ?, ?, ?)',
    [nombre, usuario, hash, rol || 'operario']
  );
  return { id: result.insertId, nombre, usuario, rol: rol || 'operario' };
};

export const getUsers = async () => {
  const [rows] = await db.query('SELECT id, nombre, usuario, rol, estado, creado_en FROM usuarios');
  return rows;
};

export const getUserById = async (id) => {
  const [rows] = await db.query('SELECT id, nombre, usuario, rol, estado FROM usuarios WHERE id = ?', [id]);
  return rows[0];
};

export const updateUser = async (id, { nombre, usuario, rol, estado }) => {
  await db.query('UPDATE usuarios SET nombre = ?, usuario = ?, rol = ?, estado = ? WHERE id = ?', [nombre, usuario, rol, estado, id]);
  return true;
};

export const deleteUser = async (id) => {
  await db.query('DELETE FROM usuarios WHERE id = ?', [id]);
  return true;
};