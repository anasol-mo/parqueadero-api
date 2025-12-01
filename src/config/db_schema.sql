CREATE DATABASE IF NOT EXISTS parqueadero;
USE parqueadero;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin','operario') DEFAULT 'operario',
  estado TINYINT DEFAULT 1,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_usuario_usuario (usuario)
);

CREATE TABLE IF NOT EXISTS celdas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  tipo ENUM('carro','moto') NOT NULL,
  disponible TINYINT DEFAULT 1,
  ubicacion VARCHAR(100),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_celdas_tipo (tipo),
  INDEX idx_celdas_disponible (disponible)
);

CREATE TABLE IF NOT EXISTS vehiculos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  placa VARCHAR(20) NOT NULL,
  tipo ENUM('carro','moto') NOT NULL,
  celda_id INT,
  hora_entrada DATETIME NOT NULL,
  hora_salida DATETIME DEFAULT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (celda_id) REFERENCES celdas(id) ON DELETE SET NULL,
  INDEX idx_vehiculos_placa (placa),
  INDEX idx_vehiculos_celda (celda_id)
);

CREATE TABLE IF NOT EXISTS pagos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehiculo_id INT NOT NULL,
  usuario_id INT NOT NULL,
  monto DECIMAL(10,2) NOT NULL,
  metodo_pago ENUM('efectivo','tarjeta','transferencia') DEFAULT 'efectivo',
  fecha_pago TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX idx_pagos_vehiculo (vehiculo_id),
  INDEX idx_pagos_usuario (usuario_id)
);

CREATE TABLE IF NOT EXISTS novedades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehiculo_id INT,
  usuario_id INT,
  descripcion TEXT,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX idx_novedades_vehiculo (vehiculo_id)
);