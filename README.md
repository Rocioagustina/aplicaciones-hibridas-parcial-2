# Agenda de Conciertos

Proyecto del segundo parcial de la materia Aplicaciones Híbridas.

Es una aplicación web full stack para consultar bandas y conciertos. Funciona como una agenda colaborativa: cualquier persona puede consultar la agenda y los usuarios registrados pueden sumar conciertos.

## Integrantes

- Rocío Jiménez
- Florencia Quintana

## Datos académicos

- Materia: Aplicaciones Híbridas
- Docente: Jonathan Emanuel Cruz
- Comisión: DWN4AV
- Año: 2026

## Tecnologías

- Frontend: React, React Router y Vite.
- Backend: Node.js y Express.
- Base de datos: MongoDB Atlas con Mongoose.
- Autenticación: JWT y bcrypt para el hash de las contraseñas.

## Estructura del proyecto

- `backend/`: API REST, organizada en rutas, controladores, servicios, modelos, middlewares y configuración de MongoDB.
- `frontend/`: aplicación React, organizada en páginas, componentes, contexto de autenticación y funciones para consumir la API.

## Cómo levantar el proyecto

Es necesario tener instalados Node.js y npm, y contar con una conexión a MongoDB.

### 1. Configuración de los archivos `.env`

Los archivos `.env` no están incluidos en el repositorio porque contienen información privada. Se entregan por separado, según la consigna del parcial.

Backend (`backend/.env`):

```
PORT=3001
MONGODB_URI=CADENA_DE_CONEXION_DE_MONGODB
SECRET_KEY=CLAVE_SECRETA_PARA_JWT
```

Se deben reemplazar los valores de ejemplo por los correspondientes a la configuración de MongoDB y JWT.

Frontend (`frontend/.env`):

```
VITE_API_URL=http://localhost:3001
```

El puerto de `VITE_API_URL` debe coincidir con el configurado en el backend.

### 2. Backend

Abrir una terminal dentro de la carpeta `backend` y ejecutar:

```
npm install
npm run dev
```

La API se ejecuta en `http://localhost:3001`.

### 3. Frontend

Con el backend funcionando, abrir otra terminal dentro de la carpeta `frontend` y ejecutar:

```
npm install
npm run dev
```

Abrir la dirección indicada por Vite en la terminal, normalmente `http://localhost:5173`.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Cierre de sesión.
- Listado de bandas y conciertos.
- Incorporación de conciertos a la agenda por usuarios autenticados.
- Operaciones CRUD de bandas y conciertos mediante la API REST.
- Protección de rutas mediante middlewares de autenticación.

## Rutas de la API

### Autenticación

- `POST /api/auth/register`: registrar un usuario.
- `POST /api/auth/login`: iniciar sesión.

### Bandas

- `GET /api/bands`: obtener las bandas.
- `GET /api/bands/:id`: obtener una banda.
- `GET /api/bands/:id/concerts`: obtener los conciertos de una banda.
- `POST /api/bands`: crear una banda (requiere autenticación).
- `PUT /api/bands/:id`: actualizar una banda (requiere autenticación).
- `DELETE /api/bands/:id`: eliminar una banda (requiere autenticación).

### Conciertos

- `GET /api/concerts`: obtener los conciertos.
- `GET /api/concerts/:id`: obtener un concierto.
- `POST /api/concerts`: crear un concierto (requiere autenticación).
- `PUT /api/concerts/:id`: actualizar un concierto (requiere autenticación).
- `DELETE /api/concerts/:id`: eliminar un concierto (requiere autenticación).

### Usuarios

- `/api/users`: rutas de gestión de usuarios protegidas mediante autenticación y verificación del rol de administrador.
