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
PORT=3000
MONGODB_URI=CADENA_DE_CONEXION_DE_MONGODB
SECRET_KEY=CLAVE_SECRETA_PARA_JWT
```

Se deben reemplazar los valores de ejemplo por los correspondientes a la configuración de MongoDB y JWT.

Frontend (`frontend/.env`):

```
VITE_API_URL=http://
```
