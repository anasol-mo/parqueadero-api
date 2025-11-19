import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import './src/config/db.js';

import usuarioRoutes from './src/routes/usuario.routes.js';
import vehiculoRoutes from './src/routes/vehiculo.routes.js';
import celdaRoutes from './src/routes/celda.routes.js';
import registroRoutes from './src/routes/registro.routes.js';
import pagoRoutes from './src/routes/pago.routes.js';
import novedadRoutes from './src/routes/novedad.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API Parqueadero - Autos Colombia' }));

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/vehiculos', vehiculoRoutes);
app.use('/api/celdas', celdaRoutes);
app.use('/api/registros', registroRoutes);
app.use('/api/pagos', pagoRoutes);
app.use('/api/novedades', novedadRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));