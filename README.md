# Exm 08 - CRUD Actores y Peliculas

Examen 08 del curso. CRUD de actores y peliculas con relacion 1:N (un actor tiene muchas peliculas) y subida de imagenes para los actores.

## Tecnologias

- Node.js + Express
- PostgreSQL (libreria pg)
- Multer (subida de imagenes)
- HTML + Bootstrap 5 + Fetch API

## Estructura

```
src/
  config/db.js
  middlewares/  (upload, validation, errorHandler)
  services/     (consultas SQL)
  controllers/  (logica de las rutas)
  routes/
  utils/fileHelper.js
  app.js
public/         (frontend estatico)
db/             (schema.sql, seed.sql, init.js)
uploads/        (imagenes subidas)
server.js
```

## Como correrlo

Tener PostgreSQL corriendo en local y crear una base (por ejemplo `exm08`).

```
npm install
npm run db:seed     # crea tablas y mete datos de ejemplo
npm run dev
```

Abrir `http://localhost:3000`.

## Variables de entorno (.env)

Se puede usar una connection string o variables sueltas.

```
DATABASE_URL=postgres://user:pass@host:5432/dbname
PORT=3000
```

O bien:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=
DB_NAME=exm08
PORT=3000
```

## Endpoints

Actores - `/api/actores`
- GET `/`           lista
- GET `/:id`        uno
- POST `/`          crear (multipart: nombre, nacionalidad, foto)
- PUT `/:id`        actualizar
- DELETE `/:id`     eliminar

Peliculas - `/api/peliculas`
- GET `/`           lista (con JOIN para mostrar el nombre del actor)
- GET `/:id`
- POST `/`          crear (JSON: titulo, anio, genero, id_actor)
- PUT `/:id`
- DELETE `/:id`

Health: `GET /api/health` -> `{ ok: true }`

## Frontend

- `/`               menu
- `/actores.html`   formulario y tabla de actores con foto
- `/peliculas.html` formulario y tabla de peliculas, el actor se elige de un select que se llena por fetch a `/api/actores`

## Validaciones

- `nombre` y `titulo` son requeridos.
- `anio` e `id_actor` deben ser numericos si vienen.
- Multer solo acepta imagenes y maximo 2 MB.
