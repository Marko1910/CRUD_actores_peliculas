# Exm 08 — CRUD Actores ↔ Películas

API REST + frontend simple para gestionar actores y películas con relación 1:N, subida de imágenes y arquitectura por capas. Listo para desplegar en **Render** (Web Service + PostgreSQL).

## Stack

- **Backend:** Node.js + Express (ES Modules)
- **DB:** PostgreSQL (`pg`) — soporta `DATABASE_URL` con SSL para Render
- **Uploads:** Multer 2.x (diskStorage, validación MIME, límite 2 MB)
- **Frontend:** HTML + Bootstrap 5 + Fetch API (estático servido por Express)

## Modelo de datos

```
actores                 peliculas
---------               ---------
id_actor (PK)  ◄────┐   id_pelicula (PK)
nombre              │   titulo
nacionalidad        └── id_actor (FK, ON DELETE SET NULL)
foto                    anio
created_at              genero
                        created_at
```

Un actor tiene 0..N películas. Si se elimina el actor, sus películas quedan con `id_actor = NULL` (no se rompe la integridad).

## Estructura

```
src/
├── config/db.js              # Pool pg (DATABASE_URL o vars sueltas)
├── middlewares/
│   ├── upload.js             # multer
│   ├── validation.js
│   └── errorHandler.js
├── services/                 # acceso a datos (SQL)
│   ├── actor.service.js
│   └── pelicula.service.js   # incluye JOIN
├── controllers/              # lógica HTTP
├── routes/                   # endpoints
├── utils/fileHelper.js       # borra fotos huérfanas
└── app.js
public/                       # frontend estático
db/
├── schema.sql
├── seed.sql
└── init.js                   # ejecuta schema (y seed con --seed)
uploads/                      # imágenes (gitignored)
server.js                     # entry point
```

## Cómo correrlo en local

Requisito: PostgreSQL local corriendo (puerto 5432) y una base creada (p. ej. `createdb exm08`).

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables
cp .env.example .env
# editar .env con tus credenciales (o DATABASE_URL)

# 3. Crear esquema (+ seed opcional)
npm run db:init        # solo schema
npm run db:seed        # schema + datos de ejemplo

# 4. Arrancar
npm run dev            # con nodemon
npm start              # producción
```

Abrir `http://localhost:3000` para el frontend.

## Variables de entorno (`.env`)

Dos formas. Usa **una** de las dos:

### A) Connection string (recomendado para Render)
| Var            | Descripción                                                                 |
|----------------|-----------------------------------------------------------------------------|
| `DATABASE_URL` | `postgres://user:pass@host:5432/dbname` (Render te la da en su panel)       |
| `PGSSL`        | `false` para desactivar SSL (uso local). En Render déjala vacía o `true`.   |

### B) Variables sueltas (local)
| Var       | Default      |
|-----------|--------------|
| `DB_HOST` | `localhost`  |
| `DB_PORT` | `5432`       |
| `DB_USER` | `postgres`   |
| `DB_PASS` | (vacío)      |
| `DB_NAME` | `exm08`      |

| Otras     | Descripción      |
|-----------|------------------|
| `PORT`    | Puerto HTTP (default `3000`) |

## Endpoints

### Actores  `/api/actores`

| Método | Ruta              | Body                                                            | Respuesta |
|--------|-------------------|-----------------------------------------------------------------|-----------|
| GET    | `/`               | —                                                               | 200, lista |
| GET    | `/:id`            | —                                                               | 200 / 404 |
| POST   | `/`               | `multipart/form-data`: `nombre*`, `nacionalidad`, `foto` (file) | 201 |
| PUT    | `/:id`            | `multipart/form-data`: idem (todos opcionales)                  | 200 / 404 |
| DELETE | `/:id`            | —                                                               | 200 / 404 |

### Películas  `/api/peliculas`

| Método | Ruta              | Body (JSON)                                       | Respuesta |
|--------|-------------------|---------------------------------------------------|-----------|
| GET    | `/`               | —                                                 | 200, lista (con `actor_nombre` por JOIN) |
| GET    | `/:id`            | —                                                 | 200 / 404 |
| POST   | `/`               | `{ titulo*, anio, genero, id_actor }`             | 201 |
| PUT    | `/:id`            | `{ titulo*, anio, genero, id_actor }`             | 200 / 404 |
| DELETE | `/:id`            | —                                                 | 200 / 404 |

`*` = requerido. Las imágenes subidas se sirven en `/uploads/<archivo>`.

### Health
`GET /api/health` → `{ ok: true }`

## Frontend

- `/` → menú
- `/actores.html` → CRUD con subida de imagen
- `/peliculas.html` → CRUD; el `<select>` de actor se llena por fetch a `/api/actores` y la tabla muestra `actor_nombre` (resultado del JOIN)

## Validaciones

- `nombre` y `titulo`: requeridos, no vacíos, longitud máxima.
- `anio` e `id_actor`: numéricos si vienen.
- Multer: solo `image/*`, máx 2 MB.
- Errores → 400 / 404 / 500 con `{ error }`.

## Deploy en Render (paso a paso)

### 1. Crear PostgreSQL
1. Render → **New +** → **PostgreSQL**.
2. Nombre: `exm08-db`. Plan free.
3. Cuando termine de crearse, copia la **Internal Database URL** (formato `postgres://...`).

### 2. Crear Web Service
1. Subir el repo a GitHub (`git init`, `git remote add origin ...`, `git push`).
2. Render → **New +** → **Web Service** → conectar el repo.
3. Configuración:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
4. **Environment Variables**:
   - `DATABASE_URL` → la *Internal Database URL* del paso anterior
   - `PORT` → Render la define solo, no es necesaria
5. Deploy. Cuando esté `Live`, abre la URL pública.

### 3. Inicializar el esquema (una sola vez)
Tienes dos opciones:

**Opción A — Render Shell** (botón "Shell" en el Web Service):
```bash
npm run db:seed
```

**Opción B — desde tu local** apuntando a la *External Database URL* de Render:
```bash
DATABASE_URL="postgres://...external..." npm run db:seed
```

### ⚠️ Imágenes en Render free
El filesystem de Render free es **efímero**: los archivos en `/uploads` se pierden en cada redeploy. Para producción real, sustituir `multer-diskstorage` por un bucket (Cloudinary, S3, R2). Para la entrega del examen es suficiente con el comportamiento actual.

## Checklist de la rúbrica

- [x] CRUD completo de actores
- [x] CRUD completo de películas
- [x] Relación 1:N con JOIN visible en `GET /api/peliculas`
- [x] Subida de imágenes con Multer
- [x] Validaciones de entrada
- [x] Arquitectura por capas (config / services / controllers / routes / middlewares)
- [x] Frontend funcional
- [x] README con instrucciones, endpoints y deploy
- [ ] Deploy en Render (sigue los pasos de arriba)
