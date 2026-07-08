/*No dara error al ejecutar este script*/
/*Ya que la base de datos si existe*/

CREATE DATABASE IF NOT EXISTS tinforce;
USE tinforce;

CREATE TABLE clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    foto VARCHAR(100),
    nombre VARCHAR(100) NOT NULL,
    dni CHAR(8) NOT NULL UNIQUE,
    telefono VARCHAR(15) NOT NULL,
    sede VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    plan VARCHAR(50) NOT NULL,
    genero VARCHAR(20) NOT NULL,
    estado_plan VARCHAR(20) DEFAULT 'Activo'
);

CREATE TABLE rutinas (
    id_rutina INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT NOT NULL,
    peso DECIMAL(5,2),
    altura DECIMAL(5,2),
    objetivo VARCHAR(100),
    nivel VARCHAR(50),
    disponibilidad VARCHAR(100),
    duracion VARCHAR(50),
    descripcion TEXT,
    FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente)
        ON DELETE CASCADE
);