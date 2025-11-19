import { db } from '../config/db.js';

export const obtenerUsuarios = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM usuario');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
};

export const obtenerUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query('SELECT * FROM usuario WHERE id_usuario = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener usuario' });
  }
};

export const crearUsuario = async (req, res) => {
  try {
    const { nombre, apellido, telefono, rol } = req.body;
    const [result] = await db.query(
      'INSERT INTO usuario (nombre, apellido, telefono, rol) VALUES (?, ?, ?, ?)',
      [nombre, apellido, telefono, rol]
    );
    const [rows] = await db.query('SELECT * FROM usuario WHERE id_usuario = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear usuario' });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, telefono, rol } = req.body;
    await db.query(
      'UPDATE usuario SET nombre = ?, apellido = ?, telefono = ?, rol = ? WHERE id_usuario = ?',
      [nombre, apellido, telefono, rol, id]
    );
    const [rows] = await db.query('SELECT * FROM usuario WHERE id_usuario = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar usuario' });
  }
};

export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM usuario WHERE id_usuario = ?', [id]);
    res.json({ message: 'Usuario eliminado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar usuario' });
  }
};