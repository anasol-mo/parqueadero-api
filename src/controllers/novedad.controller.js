import { db } from '../config/db.js';

export const obtenerNovedades = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT n.*, r.id_vehiculo, v.placa FROM novedad n JOIN registro r ON n.id_registro = r.id_registro JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener novedades' });
  }
};

export const obtenerNovedad = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM novedad WHERE id_novedad = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Novedad no encontrada' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener novedad' });
  }
};

export const crearNovedad = async (req, res) => {
  try {
    const { id_registro, descripcion, fecha } = req.body;
    const [result] = await db.query(
      'INSERT INTO novedad (id_registro, descripcion, fecha) VALUES (?, ?, ?)',
      [id_registro, descripcion, fecha]
    );
    const [rows] = await db.query('SELECT * FROM novedad WHERE id_novedad = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear novedad' });
  }
};

export const actualizarNovedad = async (req, res) => {
  try {
    const { id } = req.params;
    const { descripcion, fecha } = req.body;
    await db.query('UPDATE novedad SET descripcion = ?, fecha = ? WHERE id_novedad = ?', [descripcion, fecha, id]);
    const [rows] = await db.query('SELECT * FROM novedad WHERE id_novedad = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar novedad' });
  }
};

export const eliminarNovedad = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM novedad WHERE id_novedad = ?', [id]);
    res.json({ message: 'Novedad eliminada' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar novedad' });
  }
};