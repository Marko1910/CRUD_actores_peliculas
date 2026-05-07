import { pool } from "../config/db.js";

const SELECT_WITH_ACTOR = `
  SELECT
    p.id_pelicula,
    p.titulo,
    p.anio,
    p.genero,
    p.id_actor,
    a.nombre AS actor_nombre,
    a.foto   AS actor_foto,
    p.created_at
  FROM peliculas p
  LEFT JOIN actores a ON p.id_actor = a.id_actor
`;

export async function findAll() {
  const { rows } = await pool.query(`${SELECT_WITH_ACTOR} ORDER BY p.id_pelicula DESC`);
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `${SELECT_WITH_ACTOR} WHERE p.id_pelicula = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function create({ titulo, anio, genero, id_actor }) {
  const { rows: countRows } = await pool.query("SELECT COUNT(*)::int AS c FROM peliculas");
  if (countRows[0].c === 0) {
    await pool.query("ALTER TABLE peliculas ALTER COLUMN id_pelicula RESTART WITH 1");
  }

  const { rows } = await pool.query(
    `INSERT INTO peliculas (titulo, anio, genero, id_actor)
     VALUES ($1, $2, $3, $4)
     RETURNING id_pelicula`,
    [titulo, anio === "" ? null : anio ?? null, genero ?? null, id_actor === "" ? null : id_actor ?? null]
  );
  return findById(rows[0].id_pelicula);
}

export async function update(id, { titulo, anio, genero, id_actor }) {
  const fields = [];
  const values = [];
  let i = 1;

  if (titulo !== undefined) { fields.push(`titulo = $${i++}`); values.push(titulo); }
  if (anio !== undefined) { fields.push(`anio = $${i++}`); values.push(anio === "" ? null : anio); }
  if (genero !== undefined) { fields.push(`genero = $${i++}`); values.push(genero); }
  if (id_actor !== undefined) { fields.push(`id_actor = $${i++}`); values.push(id_actor === "" ? null : id_actor); }

  if (fields.length === 0) return findById(id);

  values.push(id);
  await pool.query(
    `UPDATE peliculas SET ${fields.join(", ")} WHERE id_pelicula = $${i}`,
    values
  );
  return findById(id);
}

export async function remove(id) {
  const { rowCount } = await pool.query(
    "DELETE FROM peliculas WHERE id_pelicula = $1",
    [id]
  );
  if (rowCount > 0) {
    const { rows } = await pool.query("SELECT COUNT(*)::int AS c FROM peliculas");
    if (rows[0].c === 0) {
      await pool.query("ALTER TABLE peliculas ALTER COLUMN id_pelicula RESTART WITH 1");
    }
  }
  return rowCount > 0;
}
