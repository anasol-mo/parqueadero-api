import { Router } from 'express';
import {
  obtenerRegistros,
  obtenerRegistro,
  crearRegistro,
  finalizarRegistro,
  eliminarRegistro
} from '../controllers/registro.controller.js';

const router = Router();

router.get('/', obtenerRegistros);
router.get('/:id', obtenerRegistro);
router.post('/', crearRegistro);
router.put('/finalizar/:id', finalizarRegistro);
router.delete('/:id', eliminarRegistro);

export default router;