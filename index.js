import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import './src/config/db.js';

import authRoutes from './src/routes/auth.routes.js';
import usuarioRoutes from './src/routes/usuario.routes.js';
import celdaRoutes from './src/routes/celda.routes.js';
import vehiculoRoutes from './src/routes/vehiculo.routes.js';
import pagoRoutes from './src/routes/pago.routes.js';
import novedadRoutes from './src/routes/novedad.routes.js';
import registroRoutes from './src/routes/registro.routes.js';

import errorHandler from './src/middlewares/errorHandler.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API Parqueadero - Autos Colombia' }));

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/celdas', celdaRoutes);
app.use('/api/vehiculos', vehiculoRoutes);
app.use('/api/pagos', pagoRoutes);
app.use('/api/novedades', novedadRoutes);
app.use('/api/registros', registroRoutes);

// error handler (último middleware)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));