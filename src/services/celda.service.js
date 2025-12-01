import { db } from '../config/db.js';

export const createCelda = async ({ codigo, tipo, ubicacion }) => {
  const [exists] = await db.query('SELECT id FROM celdas WHERE codigo = ?', [codigo]);
  if(exists.length) throw Object.assign(new Error('Codigo ya existe'), { status: 400 });
  const [result] = await db.query('INSERT INTO celdas (codigo, tipo, ubicacion) VALUES (?, ?, ?)', [codigo, tipo, ubicacion]);
  return { id: result.insertId, codigo, tipo, ubicacion };
};

export const getCeldas = async () => {
  const [rows] = await db.query('SELECT * FROM celdas');
  return rows;
};

export const getCeldaById = async (id) => {
  const [rows] = await db.query('SELECT * FROM celdas WHERE id = ?', [id]);
  return rows[0];
};

export const updateCelda = async (id, { codigo, tipo, disponible, ubicacion }) => {
  await db.query('UPDATE celdas SET codigo = ?, tipo = ?, disponible = ?, ubicacion = ? WHERE id = ?', [codigo, tipo, disponible, ubicacion, id]);
  return true;
};

export const deleteCelda = async (id) => {
  const [veh] = await db.query('SELECT id FROM vehiculos WHERE celda_id = ? AND hora_salida IS NULL', [id]);
  if(veh.length) throw Object.assign(new Error('Celda ocupada'), { status: 400 });
  await db.query('DELETE FROM celdas WHERE id = ?', [id]);
  return true;
};