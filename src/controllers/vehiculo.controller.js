import { db } from '../config/db.js';

export const obtenerVehiculos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM vehiculo');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener vehículos' });
  }
};

export const obtenerVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM vehiculo WHERE id_vehiculo = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Vehículo no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener vehículo' });
  }
};

export const crearVehiculo = async (req, res) => {
  try {
    const { placa, tipo, propietario, telefono_propietario } = req.body;
    const [result] = await db.query(
      'INSERT INTO vehiculo (placa, tipo, propietario, telefono_propietario) VALUES (?, ?, ?, ?)',
      [placa, tipo, propietario, telefono_propietario]
    );
    const [rows] = await db.query('SELECT * FROM vehiculo WHERE id_vehiculo = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear vehículo' });
  }
};

export const actualizarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    const { placa, tipo, propietario, telefono_propietario } = req.body;
    await db.query(
      'UPDATE vehiculo SET placa = ?, tipo = ?, propietario = ?, telefono_propietario = ? WHERE id_vehiculo = ?',
      [placa, tipo, propietario, telefono_propietario, id]
    );
    const [rows] = await db.query('SELECT * FROM vehiculo WHERE id_vehiculo = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar vehículo' });
  }
};

export const eliminarVehiculo = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM vehiculo WHERE id_vehiculo = ?', [id]);
    res.json({ message: 'Vehículo eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar vehículo' });
  }
};