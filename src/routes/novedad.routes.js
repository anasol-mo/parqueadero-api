import { Router } from 'express';
import {
  obtenerNovedades,
  obtenerNovedad,
  crearNovedad,
  actualizarNovedad,
  eliminarNovedad
} from '../controllers/novedad.controller.js';

const router = Router();

router.get('/', obtenerNovedades);
router.get('/:id', obtenerNovedad);
router.post('/', crearNovedad);
router.put('/:id', actualizarNovedad);
router.delete('/:id', eliminarNovedad);

export default router;