# RealTech-ESFOT

Sistema web de simulación de pruebas técnicas adaptativas para estudiantes de la ESFOT (EPN).

**Stack:** MongoDB · Express · React (Vite) · Node.js

## Integrantes

- Marjorie Valdivieso
- Emely Bone
- Maria Jose Paredes

## Despliegue

| Capa | Plataforma | URL |
|---|---|---|
| Base de datos | MongoDB Atlas | - |
| Backend | Render | https://realtech-esfot.onrender.com |
| Frontend | Netlify | `https://realtechesfot.netlify.app/` |

> El plan gratuito de Render se duerme por inactividad: la primera petición puede tardar ~50 s.

## Estructura

```
RealTech-ESFOT/
├── backend/    API REST (Express + Mongoose)
└── frontend/   Cliente web (React + Vite + Tailwind)
```

## Variables de entorno

**Backend (Render):**

| Variable | Descripción |
|---|---|
| `MONGODB_URI_LOCAL` | Cadena de conexión de Atlas |
| `JWT_SECRET` | Clave para firmar tokens |
| `URL_FRONTEND` | URL de Netlify, **con `/` al final** |
| `HOST_MAILTRAP`, `PORT_MAILTRAP`, `USER_MAILTRAP`, `PASS_MAILTRAP` | Datos del servicio de correo |

**Frontend (Netlify):**

| Variable | Valor |
|---|---|
| `VITE_BACKEND_URL` | `https://realtech-esfot.onrender.com/api` |

No subas archivos `.env` al repositorio.

## Configuración de despliegue

- **Render:** Root Directory `RealTech-ESFOT/backend` · Build `npm install` · Start `npm start`
- **Netlify:** Base directory `RealTech-ESFOT/frontend` · Build `npm run build` · Publish `dist`
- `frontend/public/_redirects` con `/*  /index.html  200` para que funcionen las rutas de React.

## Sprint 1: gestión de cuenta

| Método | Ruta (`/api`) | Función | Pantalla |
|---|---|---|---|
| POST | `/registro` | Crear cuenta (envía correo) | Register |
| GET | `/confirmar/:token` | Confirmar correo | Confirm |
| POST | `/login` | Iniciar sesión (JWT) | Login |
| POST | `/recuperarpassword` | Pedir enlace de recuperación | Forgot |
| GET | `/recuperarpassword/:token` | Validar token | Reset |
| POST | `/nuevopassword/:token` | Crear nueva contraseña | Reset |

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

Crea un `.env` en cada carpeta con las variables de arriba (en el frontend usa `VITE_BACKEND_URL=http://localhost:3000/api`).
