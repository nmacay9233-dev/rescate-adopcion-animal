# API REST - Sistema de Control de Rescate (Node.js + Express + MongoDB)

## Instalación
1. `npm install`
2. Copiar `.env.example` como `.env`
3. `npm start`

## Variables de entorno
| Variable | Descripción |
|---|---|
| PORT | Puerto del servidor (3000) |
| MONGODB_URI | Cadena de conexión local o de MongoDB Atlas (`mongodb+srv://USUARIO:CLAVE@CLUSTER/rescate_db`) |

No subir `.env` a GitHub.

## Endpoints
| Método | Ruta | Acción |
|---|---|---|
| GET | /rescates | Listar |
| GET | /rescates/:id | Buscar |
| POST | /rescates | Registrar |
| PUT | /rescates/:id | Actualizar |
| DELETE | /rescates/:id | Eliminar |

## Estructura
`src/config` (conexión), `src/models`, `src/controllers`, `src/routes`, `src/server.js`
