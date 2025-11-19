import { Router } from 'express';
import {
  obtenerCeldas,
  obtenerCelda,
  crearCelda,
  actualizarCelda,
  eliminarCelda
} from '../controllers/celda.controller.js';

const router = Router();

router.get('/', obtenerCeldas);
router.get('/:id', obtenerCelda);
router.post('/', crearCelda);
router.put('/:id', actualizarCelda);
router.delete('/:id', eliminarCelda);

export default router;