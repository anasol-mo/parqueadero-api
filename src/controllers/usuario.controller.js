import * as userService from '../services/user.service.js';

export const crearUsuario = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (err) { next(err); }
};

export const listarUsuarios = async (req, res, next) => {
  try {
    const rows = await userService.getUsers();
    res.json(rows);
  } catch (err) { next(err); }
};

export const obtenerUsuario = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if(!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (err) { next(err); }
};

export const actualizarUsuario = async (req, res, next) => {
  try {
    await userService.updateUser(req.params.id, req.body);
    res.json({ msg: 'Usuario actualizado' });
  } catch (err) { next(err); }
};

export const eliminarUsuario = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ msg: 'Usuario eliminado' });
  } catch (err) { next(err); }
};