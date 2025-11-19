import { db } from '../config/db.js';

export const obtenerPagos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT p.*, r.id_vehiculo FROM pago p JOIN registro r ON p.id_registro = r.id_registro');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener pagos' });
  }
};

export const obtenerPago = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM pago WHERE id_pago = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Pago no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener pago' });
  }
};

export const crearPago = async (req, res) => {
  try {
    const { id_registro, fecha_pago, valor, metodo } = req.body;
    const [result] = await db.query(
      'INSERT INTO pago (id_registro, fecha_pago, valor, metodo, estado) VALUES (?, ?, ?, ?, ?)',
      [id_registro, fecha_pago, valor, metodo, 'Pagado']
    );
    const [rows] = await db.query('SELECT * FROM pago WHERE id_pago = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear pago' });
  }
};

export const actualizarPago = async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha_pago, valor, metodo, estado } = req.body;
    await db.query(
      'UPDATE pago SET fecha_pago = ?, valor = ?, metodo = ?, estado = ? WHERE id_pago = ?',
      [fecha_pago, valor, metodo, estado, id]
    );
    const [rows] = await db.query('SELECT * FROM pago WHERE id_pago = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar pago' });
  }
};

export const eliminarPago = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM pago WHERE id_pago = ?', [id]);
    res.json({ message: 'Pago eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar pago' });
  }
};