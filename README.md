# Parqueadero API - Autos Colombia

API REST construida con Node.js, Express y MySQL para gestionar un parqueadero.

## Características
- Gestión de usuarios (empleados)
- Gestión de vehículos
- Gestión de celdas
- Registro de entradas/salidas
- Gestión de pagos
- Registro de novedades

## Requisitos
- Node.js (>=16)
- MySQL o MariaDB

## Instalación
1. Clona el repositorio:
```
git clone <tu-repo-url>
cd parqueadero-api
```
2. Instala dependencias:
```
npm install
```
3. Crea un archivo `.env` basado en `.env.example` y ajusta las credenciales.
4. Crea la base de datos ejecutando el script `db/schema.sql` en tu servidor MySQL (o usa MySQL Workbench).
5. Levanta el servidor:
```
npm run dev
```
## Rutas principales
- /api/usuarios
- /api/vehiculos
- /api/celdas
- /api/registros
- /api/pagos
- /api/novedades

Cada ruta soporta métodos GET, POST, PUT, DELETE según corresponda (ver archivos `src/routes`).

## Archivo SQL
El archivo `db/schema.sql` contiene las instrucciones para crear la base de datos y tablas.