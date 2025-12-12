import { db } from '../config/db.js';

export const obtenerPagos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pagos');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const obtenerPago = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM pagos WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Pago no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const crearPago = async (req, res) => {
  try {
    const { id_registro, monto, metodo_pago } = req.body;

    if (!id_registro || !monto || !metodo_pago) {
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    const [result] = await db.query(
      'INSERT INTO pagos (id_registro, monto, metodo_pago, fecha_pago) VALUES (?, ?, ?, NOW())',
      [id_registro, monto, metodo_pago]
    );

    res.json({ message: 'Pago registrado', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const actualizarPago = async (req, res) => {
  try {
    const { monto, metodo_pago } = req.body;

    await db.query(
      'UPDATE pagos SET monto = ?, metodo_pago = ? WHERE id = ?',
      [monto, metodo_pago, req.params.id]
    );

    res.json({ message: 'Pago actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const eliminarPago = async (req, res) => {
  try {
    await db.query('DELETE FROM pagos WHERE id = ?', [req.params.id]);
    res.json({ message: 'Pago eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};