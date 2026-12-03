# Agenda de Conciertos

Proyecto desarrollado para el segundo parcial de **Aplicaciones Híbridas**. Consiste en una aplicación web full stack que permite consultar bandas y conciertos, además de registrar usuarios e iniciar sesión.

## Integrantes

- Rocío Jiménez
- Florencia Quintana

**Docente:** Jonathan Emanuel Cruz  
**Comisión:** DWN4AV  
**Año:** 2026

## Tecnologías utilizadas

- **Frontend:** React, React Router y Vite.
- **Backend:** Node.js y Express.
- **Base de datos:** MongoDB con Mongoose.
- **Autenticación:** JSON Web Tokens (JWT) y bcrypt para el almacenamiento seguro de contraseñas.

## Estructura del proyecto

- `backend/`: API REST, rutas, controladores, modelos, configuración de MongoDB y middlewares.
- `frontend/`: aplicación React, páginas, componentes, contexto de autenticación y funciones para consumir la API.

## Requisitos para ejecutarlo

- Tener instalados Node.js y npm.
- Contar con una base de datos MongoDB accesible y su cadena de conexión.
- Configurar los archivos `.env` del backend y del frontend.

## Configuración

Crear o completar el archivo `backend/.env` con las siguientes variables:

```env
PORT=3000
MONGODB_URI=CADENA_DE_CONEXION_DE_MONGODB
SECRET_KEY=CLAVE_SECRETA_PARA_JWT
```

En `MONGODB_URI` se debe colocar la cadena real de conexión a MongoDB; en `SECRET_KEY`, una clave privada para firmar los tokens. Los valores mostrados son marcadores de posición.

Crear o completar el archivo `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

El puerto configurado en `VITE_API_URL` debe coincidir con el puerto del backend. **No subir los `.env` con contraseñas o credenciales a un repositorio público.** Estos archivos se entregan por separado, según la consigna.

## Instalación y ejecución

1. Abrir una terminal en la carpeta `backend` y ejecutar:

   ```bash
   npm install
   npm run dev
   ```

2. Dejar el backend ejecutándose. Abrir otra terminal en la carpeta `frontend` y ejecutar:

   ```bash
   npm install
   npm run dev
   ```

3. Abrir la dirección que muestra Vite en la terminal; con la configuración utilizada durante el desarrollo es `http://localhost:5173`.

La API REST se ejecuta en `http://localhost:3000`, siempre que `PORT=3000`.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT y cierre de sesión.
- Listado de bandas y conciertos desde MongoDB.
- API REST con operaciones CRUD para bandas y conciertos.
- Rutas de escritura protegidas mediante middleware de autenticación.

## Rutas principales de la API

- `POST /api/auth/register`: registrar un usuario.
- `POST /api/auth/login`: iniciar sesión.
- `GET /api/bands`: consultar bandas.
- `GET /api/bands/:id`: consultar una banda.
- `GET /api/bands/:id/concerts`: consultar conciertos de una banda.
- `POST /api/bands`, `PUT /api/bands/:id`, `DELETE /api/bands/:id`: gestionar bandas (requieren autenticación).
- `GET /api/concerts`: consultar conciertos.
- `GET /api/concerts/:id`: consultar un concierto.
- `POST /api/concerts`, `PUT /api/concerts/:id`, `DELETE /api/concerts/:id`: gestionar conciertos (requieren autenticación).

Las rutas de gestión de usuarios están disponibles bajo `/api/users` y tienen protección mediante middlewares de autenticación y rol.
