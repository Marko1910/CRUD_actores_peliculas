-- Datos de ejemplo para PostgreSQL
-- Conectarse a la base destino antes de ejecutar.

INSERT INTO actores (nombre, nacionalidad) VALUES
  ('Leonardo DiCaprio', 'Estadounidense'),
  ('Penelope Cruz', 'Espanola'),
  ('Tom Hanks', 'Estadounidense');

INSERT INTO peliculas (titulo, anio, genero, id_actor) VALUES
  ('Inception', 2010, 'Ciencia ficcion', 1),
  ('The Revenant', 2015, 'Drama', 1),
  ('Vicky Cristina Barcelona', 2008, 'Romance', 2),
  ('Forrest Gump', 1994, 'Drama', 3),
  ('Cast Away', 2000, 'Aventura', 3);
