import { Router } from 'express';
import * as usuarioCtrl from '../controllers/usuario.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validateBody } from '../middlewares/validate.js';
import Joi from 'joi';

const router = Router();

const schemaCreate = Joi.object({
  nombre: Joi.string().min(3).required(),
  usuario: Joi.string().min(3).required(),
  password: Joi.string().min(6).required(),
  rol: Joi.string().valid('admin','operario').default('operario')
});

const schemaUpdate = Joi.object({
  nombre: Joi.string().min(3),
  usuario: Joi.string().min(3),
  rol: Joi.string().valid('admin','operario'),
  estado: Joi.number().valid(0,1)
});

router.post('/', requireAuth, requireRole(['admin']), validateBody(schemaCreate), usuarioCtrl.crearUsuario);
router.get('/', requireAuth, requireRole(['admin']), usuarioCtrl.listarUsuarios);
router.get('/:id', requireAuth, requireRole(['admin']), usuarioCtrl.obtenerUsuario);
router.put('/:id', requireAuth, requireRole(['admin']), validateBody(schemaUpdate), usuarioCtrl.actualizarUsuario);
router.delete('/:id', requireAuth, requireRole(['admin']), usuarioCtrl.eliminarUsuario);

export default router;