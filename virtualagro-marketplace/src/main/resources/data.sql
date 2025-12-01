INSERT INTO CATEGORY(name) VALUES ('Tubérculos');
INSERT INTO CATEGORY(name) VALUES ('Hortalizas');
INSERT INTO CATEGORY(name) VALUES ('Frutas');

INSERT INTO PRODUCT(name, description, price, stock, unit, image_url, category_id) VALUES
('Papa criolla','Papa criolla fresca de productores locales', 3500.00, 100, 'kg', 'http://localhost:8080/img/papaCriolla.jpg', 1),
('Tomate chonto','Tomate rojo seleccionado de invernadero', 2800.00, 80, 'kg', 'http://localhost:8080/img/tomateChonto.jpg', 2),
('Mango tommy','Mango dulce listo para consumo', 3000.00, 60, 'kg', 'http://localhost:8080/img/mangoTommy.jpg', 3),
('Cebolla larga','Cebolla fresca en manojos', 1500.00, 50, 'manojo', 'http://localhost:8080/img/cebollaLarga.jpg', 2);
