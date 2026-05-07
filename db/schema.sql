-- Esquema PostgreSQL: exm08
-- Idempotente: se puede ejecutar varias veces sin destruir datos.
-- Relacion 1:N -> un actor tiene muchas peliculas.

CREATE TABLE IF NOT EXISTS actores (
  id_actor     INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre       VARCHAR(100) NOT NULL,
  nacionalidad VARCHAR(80),
  foto         VARCHAR(255),
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS peliculas (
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

CREATE INDEX IF NOT EXISTS idx_peliculas_actor ON peliculas(id_actor);
