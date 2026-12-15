# RealTech-ESFOT

Sistema web de simulación de pruebas técnicas adaptativas para estudiantes de la ESFOT (EPN).

**Integrantes:** Marjorie Valdivieso · Emely Bone · Maria Jose Paredes

**Stack:** MongoDB · Express · React (Vite) · Node.js

## Despliegue

| Capa | Plataforma | URL |
|---|---|---|
| Base de datos | MongoDB Atlas | - |
| Backend | Render | https://realtech-esfot.onrender.com |
| Frontend | Netlify | https://realtechesfot.netlify.app |

> El plan gratuito de Render se duerme por inactividad: la primera petición puede tardar ~50 s.

## Funcionalidades (Sprint 1)

Registro con confirmación por correo, login con JWT, recuperación de contraseña, protección de rutas, ver y actualizar perfil, y cambio de contraseña.

| Método | Ruta (`/api`) | Función |
|---|---|---|
| POST | `/registro` | Crear cuenta |
| GET | `/confirmar/:token` | Confirmar correo |
| POST | `/login` | Iniciar sesión |
| POST | `/recuperarpassword` | Pedir enlace |
| GET | `/recuperarpassword/:token` | Validar token |
| POST | `/nuevopassword/:token` | Nueva contraseña |
| GET | `/perfil` | Ver perfil |
| PUT | `/usuario/:id` | Actualizar perfil |
| PUT | `/usuario/actualizarpassword/:id` | Cambiar contraseña |

## Variables de entorno

**Backend (`backend/.env`):** `PORT`, `MONGODB_URI_LOCAL`, `JWT_SECRET`, `URL_FRONTEND` (con `/` al final), `HOST_MAILTRAP`, `PORT_MAILTRAP`, `USER_MAILTRAP`, `PASS_MAILTRAP`

**Frontend (`frontend/.env`):** `VITE_BACKEND_URL` (ej. `http://localhost:3000/api`)

No subas los archivos `.env` al repositorio.

## Ejecutar en local

```bash
# Backend
cd RealTech-ESFOT/backend
npm install
npm run dev

# Frontend
cd RealTech-ESFOT/frontend
npm install
npm run dev
```
