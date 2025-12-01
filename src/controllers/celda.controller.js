import * as celdaService from '../services/celda.service.js';

export const crearCelda = async (req, res, next) => {
  try {
    const celda = await celdaService.createCelda(req.body);
    res.status(201).json(celda);
  } catch (err) { next(err); }
};

export const listarCeldas = async (req, res, next) => {
  try {
    const celdas = await celdaService.getCeldas();
    res.json(celdas);
  } catch (err) { next(err); }
};

export const obtenerCelda = async (req, res, next) => {
  try {
    const celda = await celdaService.getCeldaById(req.params.id);
    if(!celda) return res.status(404).json({ error: 'Celda no encontrada' });
    res.json(celda);
  } catch (err) { next(err); }
};

export const actualizarCelda = async (req, res, next) => {
  try {
    await celdaService.updateCelda(req.params.id, req.body);
    res.json({ msg: 'Celda actualizada' });
  } catch (err) { next(err); }
};

export const eliminarCelda = async (req, res, next) => {
  try {
    await celdaService.deleteCelda(req.params.id);
    res.json({ msg: 'Celda eliminada' });
  } catch (err) { next(err); }
};