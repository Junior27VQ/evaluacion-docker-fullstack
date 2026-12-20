CREATE TABLE proveedores (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(80),
  ciudad VARCHAR(50),
  telefono VARCHAR(20)
);

INSERT INTO proveedores (nombre, ciudad, telefono) VALUES
  ('Distribuidora Norte', 'Esmeraldas', '062700111'),
  ('Suministros del Sur', 'Quito', '022450987');

SELECT * FROM proveedores;
