import { Router } from 'express';
import * as celdaCtrl from '../controllers/celda.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validateBody } from '../middlewares/validate.js';
import Joi from 'joi';

const router = Router();

const schemaCreate = Joi.object({
  codigo: Joi.string().min(1).required(),
  tipo: Joi.string().valid('carro','moto').required(),
  ubicacion: Joi.string().allow('', null)
});

const schemaUpdate = Joi.object({
  codigo: Joi.string().min(1),
  tipo: Joi.string().valid('carro','moto'),
  disponible: Joi.number().valid(0,1),
  ubicacion: Joi.string().allow('', null)
});

router.post(
  '/',
  requireAuth,
  requireRole(['admin', 'operario']),
  validateBody(schemaCreate),
  celdaCtrl.crearCelda
);

router.get(
  '/',
  requireAuth,
  requireRole(['admin', 'operario']),
  celdaCtrl.listarCeldas
);

router.get(
  '/:id',
  requireAuth,
  requireRole(['admin', 'operario']),
  celdaCtrl.obtenerCelda
);

router.put(
  '/:id',
  requireAuth,
  requireRole(['admin', 'operario']),
  validateBody(schemaUpdate),
  celdaCtrl.actualizarCelda
);

router.delete(
  '/:id',
  requireAuth,
  requireRole(['admin']),
  celdaCtrl.eliminarCelda
);

export default router;