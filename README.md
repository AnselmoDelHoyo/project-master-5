# Movies & Characters API

API REST desarrollada con **Node.js**, **Express** y **MongoDB** mediante **Mongoose**. Permite consultar, crear, editar y eliminar personajes y películas.

La API está pensada para consumirse desde herramientas como Postman, Insomnia o cualquier cliente HTTP.

## Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- Helmet

## Estructura del proyecto

```text
.
├── index.js
├── utils/
│   └── db.js
├── models/
│   ├── Character.js
│   └── Movie.js
├── routes/
│   ├── movies.routes.js
│   └── characters.routes.js
├── seeds/
│   ├── characters.seeds.js
│   └── movies.seed.js
├── .env
└── package.json
```

## Requisitos previos

Antes de ejecutar el proyecto, necesitas tener instalado:

- Node.js 18 o superior
- MongoDB local o una instancia de MongoDB Atlas
- Postman, Insomnia o curl para probar la API

## Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone "https://github.com/AnselmoDelHoyo/project-master-5"
cd <NOMBRE_DEL_PROYECTO>
npm install
```

## Configuración

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
DB_URL=mongodb://127.0.0.1:27017/movies_db
PORT=3000
```

Si utilizas MongoDB Atlas, usa tu cadena de conexión:

```env
DB_URL=mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/movies_db
```

No subas el archivo `.env` a GitHub. Añádelo a `.gitignore`:

```text
.env
node_modules/
```

## Ejecución

Para iniciar el servidor:

```bash
node index.js
```

Si el proyecto incluye un script en `package.json`, también puedes usar:

```bash
npm start
```

El servidor se ejecutará por defecto en:

```text
http://localhost:3000
```

## Comprobación del servidor

Haz una petición `GET` a:

```text
http://localhost:3000/
```

Respuesta esperada:

```text
Server is running
```

## Base de datos

Al iniciar la aplicación, la función `connect()` se conecta a MongoDB y siembra la base de datos con los documentos definidos en:

- `seeds/characters.seeds.js`
- `seeds/movies.seed.js`

Los datos iniciales se insertan en las colecciones `characters` y `movies`.

> Importante: si la función de conexión borra e inserta los seeds en cada arranque, cualquier personaje creado manualmente se eliminará al reiniciar el servidor.

## Endpoints

### Characters

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/characters` | Obtiene todos los personajes |
| `GET` | `/characters/:id` | Obtiene un personaje por su ID |
| `GET` | `/characters/alias/:alias` | Obtiene personajes por alias |
| `GET` | `/characters/age/:age` | Obtiene personajes mayores que la edad indicada |
| `POST` | `/characters/create` | Crea un nuevo personaje |
| `PUT` | `/characters/edit/:id` | Edita un personaje existente |
| `DELETE` | `/characters/:id` | Elimina un personaje |

### Movies

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/api/movies` | Obtiene todas las películas |
| `GET` | `/api/movies/:id` | Obtiene una película por su ID |
| `POST` | `/api/movies/create` | Crea una nueva película |
| `PUT` | `/api/movies/edit/:id` | Edita una película existente |
| `DELETE` | `/api/movies/:id` | Elimina una película |

## Ejemplos de uso

### Obtener todos los personajes

```http
GET http://localhost:3000/characters
```

Respuesta:

```json
[
  {
    "_id": "665f1b2c9d3e4a0012345678",
    "name": "Bruce Wayne",
    "age": 35,
    "alias": "Batman"
  }
]
```

### Obtener un personaje por ID

```http
GET http://localhost:3000/characters/665f1b2c9d3e4a0012345678
```

### Crear un personaje

```http
POST http://localhost:3000/characters/create
Content-Type: application/json
```

Body:

```json
{
  "name": "Diana Prince",
  "age": 5000,
  "alias": "Wonder Woman"
}
```

Respuesta:

```json
{
  "_id": "665f1b2c9d3e4a0012345679",
  "name": "Diana Prince",
  "age": 5000,
  "alias": "Wonder Woman"
}
```

### Editar un personaje

```http
PUT http://localhost:3000/characters/edit/665f1b2c9d3e4a0012345678
Content-Type: application/json
```

Body:

```json
{
  "name": "Bruce Wayne",
  "age": 36,
  "alias": "Batman"
}
```

### Eliminar un personaje

```http
DELETE http://localhost:3000/characters/665f1b2c9d3e4a0012345678
```

Respuesta:

```json
"Character deleted!"
```

## Códigos de respuesta

| Código | Significado |
|---|---|
| `200` | Petición correcta |
| `201` | Recurso creado correctamente |
| `404` | Recurso no encontrado |
| `500` | Error interno del servidor |

## Pruebas con Postman

1. Abre Postman.
2. Crea una nueva petición.
3. Usa `http://localhost:3000` como base URL.
4. Para `POST` y `PUT`, selecciona **Body → raw → JSON**.
5. Añade la cabecera:

```text
Content-Type: application/json
```

6. Envía la petición y revisa el código de estado y el cuerpo de la respuesta.

## Seguridad

El proyecto utiliza Helmet para añadir cabeceras de seguridad HTTP. Durante el desarrollo, la configuración de Content Security Policy puede bloquear peticiones internas de Chrome DevTools, pero esto no afecta al funcionamiento de la API cuando se prueba desde Postman.

## Próximas mejoras

- Añadir validación de datos con Joi o Zod.
- Añadir manejo centralizado de errores.
- Añadir autenticación con JWT.
- Añadir tests con Jest y Supertest.
- Añadir paginación y filtros avanzados.

### Obtener todas las películas

Petición:

```http
GET http://localhost:3000/movies
```

![Prueba GET de todos los personajes en Postman](media/Captura%20de%20pantalla%202026-11-26%20131549.png)

### Crear una película

Petición:

```http
POST http://localhost:3000/movies
Content-Type: application/json
```

Body:

```json
{
    "title": "Aca",
    "director": "Anselmo Del Hoyo",
    "year": 2004,
    "genre": "Comedy",
    "duration": "1:30:00"
}
```

![Prueba POST para crear un personaje en Postman](media/Captura%20de%20pantalla%202026-11-26%20131610.png)

### Editar una película

Petición:

```http
PUT http://localhost:3000/movie/:id
Content-Type: application/json
```

![Prueba PUT para editar un personaje en Postman](media/Captura%20de%20pantalla%202026-11-26%20131807.png)

### Eliminar una película

Petición:

```http
DELETE http://localhost:3000/movies/:id
```

![Prueba DELETE para eliminar un personaje en Postman](media/Captura%20de%20pantalla%202026-11-26%20131851.png)