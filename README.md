# DEVOPS-WEB Practice Project

Proyecto multicapa para practicar Docker, integración y despliegues.

## 🗂️ Estructura del Proyecto

| Carpeta / Archivo | Función |
| :--- | :--- |
| **`frontend/`** | Interfaz visual para el usuario |
| ├── `index.html` | Página principal |
| ├── `css/style.css` | Diseños y estilos visuales |
| └── `js/app.js` | Lógica del cliente y llamadas a la API |
| **`backend/`** | Servidor Node.js con Express |
| ├── `server.js` | Arranca el servidor |
| ├── `config/database.js` | Conexión con MySQL |
| ├── `routes/` | Rutas de la API |
| └── `controllers/` | Operaciones y consultas a la BD |
| **`database/`** | Script inicializador |
| └── `schema.sql` | Crea la BD MySQL y las tablas |
| **Raíz (`/`)** | Configuración de Docker y Git |
| ├── `Dockerfile` | Construye la imagen del backend |
| ├── `docker-compose.yml` | Levantamiento de los 3 servicios |
| ├── `.gitignore` | Archivos ignorados por Git |
| └── `README.md` | Documentación |

## 🚀 Cómo ponerlo en marcha

```bash
docker-compose up --build -d