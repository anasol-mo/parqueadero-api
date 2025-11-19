import { db } from '../config/db.js';

export const obtenerCeldas = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM celda');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener celdas' });
  }
};

export const obtenerCelda = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM celda WHERE id_celda = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Celda no encontrada' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener celda' });
  }
};

export const crearCelda = async (req, res) => {
  try {
    const { numero_celda, estado } = req.body;
    const [result] = await db.query(
      'INSERT INTO celda (numero_celda, estado) VALUES (?, ?)',
      [numero_celda, estado]
    );
    const [rows] = await db.query('SELECT * FROM celda WHERE id_celda = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear celda' });
  }
};

export const actualizarCelda = async (req, res) => {
  try {
    const { id } = req.params;
    const { numero_celda, estado } = req.body;
    await db.query(
      'UPDATE celda SET numero_celda = ?, estado = ? WHERE id_celda = ?',
      [numero_celda, estado, id]
    );
    const [rows] = await db.query('SELECT * FROM celda WHERE id_celda = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar celda' });
  }
};

export const eliminarCelda = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM celda WHERE id_celda = ?', [id]);
    res.json({ message: 'Celda eliminada' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar celda' });
  }
};