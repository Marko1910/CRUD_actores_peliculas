-- Esquema PostgreSQL: exm08
-- Relacion 1:N -> un actor tiene muchas peliculas
-- Conectarse a la base destino antes de ejecutar (en Render: ya estas conectado).

DROP TABLE IF EXISTS peliculas;
DROP TABLE IF EXISTS actores;

CREATE TABLE actores (
  id_actor     INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre       VARCHAR(100) NOT NULL,
  nacionalidad VARCHAR(80),
  foto         VARCHAR(255),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE peliculas (
  id_pelicula  INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo       VARCHAR(150) NOT NULL,
  anio         INT,
  genero       VARCHAR(60),
  id_actor     INT,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pelicula_actor
    FOREIGN KEY (id_actor) REFERENCES actores(id_actor)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);

CREATE INDEX idx_peliculas_actor ON peliculas(id_actor);
