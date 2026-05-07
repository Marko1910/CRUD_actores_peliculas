-- Datos de ejemplo (solo se insertan si la tabla actores esta vacia).

INSERT INTO actores (nombre, nacionalidad)
SELECT * FROM (VALUES
  ('Leonardo DiCaprio', 'Estadounidense'),
  ('Penelope Cruz', 'Espanola'),
  ('Tom Hanks', 'Estadounidense')
) AS v(nombre, nacionalidad)
WHERE NOT EXISTS (SELECT 1 FROM actores);

INSERT INTO peliculas (titulo, anio, genero, id_actor)
SELECT * FROM (VALUES
  ('Inception', 2010, 'Ciencia ficcion', 1),
  ('The Revenant', 2015, 'Drama', 1),
  ('Vicky Cristina Barcelona', 2008, 'Romance', 2),
  ('Forrest Gump', 1994, 'Drama', 3),
  ('Cast Away', 2000, 'Aventura', 3)
) AS v(titulo, anio, genero, id_actor)
WHERE NOT EXISTS (SELECT 1 FROM peliculas);
