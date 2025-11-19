import { db } from '../config/db.js';

export const obtenerRegistros = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT r.*, v.placa, c.numero_celda FROM registro r JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo JOIN celda c ON r.id_celda = c.id_celda');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener registros' });
  }
};

export const obtenerRegistro = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT r.*, v.placa, c.numero_celda FROM registro r JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo JOIN celda c ON r.id_celda = c.id_celda WHERE id_registro = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Registro no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener registro' });
  }
};

export const crearRegistro = async (req, res) => {
  try {
    const { id_vehiculo, id_celda, fecha_entrada, hora_entrada } = req.body;
    // marcar celda como Ocupada
    await db.query('UPDATE celda SET estado = ? WHERE id_celda = ?', ['Ocupada', id_celda]);
    const [result] = await db.query(
      'INSERT INTO registro (id_vehiculo, id_celda, fecha_entrada, hora_entrada) VALUES (?, ?, ?, ?)',
      [id_vehiculo, id_celda, fecha_entrada, hora_entrada]
    );
    const [rows] = await db.query('SELECT * FROM registro WHERE id_registro = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear registro' });
  }
};

export const finalizarRegistro = async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha_salida, hora_salida } = req.body;
    await db.query('UPDATE registro SET fecha_salida = ?, hora_salida = ? WHERE id_registro = ?', [fecha_salida, hora_salida, id]);
    // liberar celda asociada
    const [rows] = await db.query('SELECT id_celda FROM registro WHERE id_registro = ?', [id]);
    if (rows.length > 0) {
      const id_celda = rows[0].id_celda;
      await db.query('UPDATE celda SET estado = ? WHERE id_celda = ?', ['Disponible', id_celda]);
    }
    const [updated] = await db.query('SELECT * FROM registro WHERE id_registro = ?', [id]);
    res.json(updated[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al finalizar registro' });
  }
};

export const eliminarRegistro = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM registro WHERE id_registro = ?', [id]);
    res.json({ message: 'Registro eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar registro' });
  }
};