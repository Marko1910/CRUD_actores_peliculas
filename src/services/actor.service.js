import { pool } from "../config/db.js";

const SELECT_FIELDS = "id_actor, nombre, nacionalidad, foto, created_at";

export async function findAll() {
  const { rows } = await pool.query(
    `SELECT ${SELECT_FIELDS} FROM actores ORDER BY id_actor DESC`
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    `SELECT ${SELECT_FIELDS} FROM actores WHERE id_actor = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function create({ nombre, nacionalidad, foto }) {
  const { rows: countRows } = await pool.query("SELECT COUNT(*)::int AS c FROM actores");
  if (countRows[0].c === 0) {
    await pool.query("ALTER TABLE actores ALTER COLUMN id_actor RESTART WITH 1");
  }

  const { rows } = await pool.query(
    `INSERT INTO actores (nombre, nacionalidad, foto)
     VALUES ($1, $2, $3)
     RETURNING ${SELECT_FIELDS}`,
    [nombre, nacionalidad ?? null, foto ?? null]
  );
  return rows[0];
}

export async function update(id, { nombre, nacionalidad, foto }) {
  const fields = [];
  const values = [];
  let i = 1;

  if (nombre !== undefined) { fields.push(`nombre = $${i++}`); values.push(nombre); }
  if (nacionalidad !== undefined) { fields.push(`nacionalidad = $${i++}`); values.push(nacionalidad); }
  if (foto !== undefined) { fields.push(`foto = $${i++}`); values.push(foto); }

  if (fields.length === 0) return findById(id);

  values.push(id);
  const { rows } = await pool.query(
    `UPDATE actores SET ${fields.join(", ")}
     WHERE id_actor = $${i}
     RETURNING ${SELECT_FIELDS}`,
    values
  );
  return rows[0] || null;
}

export async function remove(id) {
  const { rowCount } = await pool.query(
    "DELETE FROM actores WHERE id_actor = $1",
    [id]
  );
  if (rowCount > 0) {
    const { rows } = await pool.query("SELECT COUNT(*)::int AS c FROM actores");
    if (rows[0].c === 0) {
      await pool.query("ALTER TABLE actores ALTER COLUMN id_actor RESTART WITH 1");
    }
  }
  return rowCount > 0;
}
