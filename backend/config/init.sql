CREATE TABLE clientes (
  id_cliente 	SERIAL PRIMARY KEY, 
  nombre 	VARCHAR(100) NOT NULL,
  apellido 	VARCHAR (100) NOT NULL,
  email		VARCHAR(255) UNIQUE NOT NULL, 
  pass 		VARCHAR(60) NOT NULL, 
  rol VARCHAR(50) NOT NULL CHECK (rol IN ('admin', 'usuario', 'editor'))
);

CREATE TABLE productos (
  producto_id	SERIAL PRIMARY KEY, 
  nombre	VARCHAR(150) NOT NULL, 
  descripcion 	TEXT,
  precio 	DECIMAL(10,2) NOT NULL CHECK (precio >= 0), 
  imagen_url	TEXT NOT NULL
);

CREATE TABLE ventas (
  venta_id 	SERIAL PRIMARY KEY, 
  id_cliente 	INT NOT NULL,
  producto_id 	INT NOT NULL, 
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente) ON DELETE CASCADE,
  FOREIGN KEY (producto_id) REFERENCES productos(producto_id) ON DELETE CASCADE
);

INSERT INTO productos (nombre, descripcion, precio, imagen_url) VALUES
('Fantasy EDP 100 ml', 'Es el perfume más exitoso y emblemático de la cantante. Se describe como un "cuento de hadas embotellado", muy dulce, coqueto y con un toque goloso gracias a su mezcla de frutas y postres.', 36990, '/perfumes/perfume-1.svg'),
('Hidden Fantasy EDP 100 ml', 'Es una fragancia cálida, romántica y ligeramente especiada con un fuerte protagonismo cítrico al inicio. Se presenta en una botella color rojo cereza que simboliza la pasión y el misterio.', 32460, '/perfumes/perfume-2.svg'),
('Curious EDP 100 ml', 'A diferencia de sus perfumes más dulces, Curious es más fresco, chispeante y floral, pensado para una mujer atrevida y curiosa.', '25370', '/perfumes/perfume-3.svg'),
('Fantasy Intense EDP 100 ml', 'Es una versión más profunda, sensual y concentrada del Fantasy original de 2005. Mantiene la esencia golosa de frutas y repostería, pero añade una base amaderada y terrosa que le da madurez y fijación.', '34616', '/perfumes/perfume-4.svg'),
('Naked Fantasy EDP 100 ml', 'Lanzado en 2022, es un aroma suave, íntimo y cremoso diseñado para fundirse con la piel. A diferencia de los anteriores, baja la intensidad del azúcar pesada para resaltar frutas aterciopeladas como el durazno con fondo avainillado', '29400', '/perfumes/perfume-5.svg');

INSERT INTO clientes (nombre, apellido, email, pass, rol) VALUES 
('Mariana', 'Villarroel', 'mariv@gmail.com', 'admin123', 'admin'),
('Petronila', 'Diaz', 'pdiaz@gmail.com', 'user123', 'usuario'),
('Javiera', 'Contreras', 'javc@gmail.com', 'editor123', 'usuario'),
('Sandra', 'Silva', 'sands@gmail.com', 'user456', 'usuario'),
('Andrea', 'Sepulveda', 'andys@gmail.com', 'admin456', 'admin');

INSERT INTO ventas (id_cliente, producto_id, fecha) VALUES 
(1, 3, '2021-03-10 08:30:00'),
(2, 5, '2023-05-25 09:15:00'),
(3, 1, '2020-02-26 10:00:00'),
(4, 4, '2022-06-11 11:45:00'),
(5, 2, '2020-02-28 12:30:00');


SELECT * FROM clientes;
SELECT * FROM productos;
SELECT * FROM ventas;