import { Router } from 'express';
import {
  obtenerVehiculos,
  obtenerVehiculo,
  crearVehiculo,
  actualizarVehiculo,
  eliminarVehiculo
} from '../controllers/vehiculo.controller.js';

const router = Router();

router.get('/', obtenerVehiculos);
router.get('/:id', obtenerVehiculo);
router.post('/', crearVehiculo);
router.put('/:id', actualizarVehiculo);
router.delete('/:id', eliminarVehiculo);

export default router;