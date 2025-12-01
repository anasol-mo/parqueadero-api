import { db } from '../config/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const login = async (req, res) => {
  try {
    console.log("BODY RECIBIDO:", req.body);
    const { usuario, password } = req.body;
    if(!usuario || !password) return res.status(400).json({ error: 'Datos incompletos' });
    const [rows] = await db.query('SELECT * FROM usuarios WHERE usuario = ?', [usuario]);
    if(!rows.length) return res.status(400).json({ error: 'Usuario o contraseña inválidos' });
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({ error: 'Usuario o contraseña inválidos' });
    const token = jwt.sign({ id: user.id, usuario: user.usuario, rol: user.rol }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    res.json({ token, user: { id: user.id, nombre: user.nombre, usuario: user.usuario, rol: user.rol } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};