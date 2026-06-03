# Physio Story — Proyecto Final

Aplicación web para la gestión de historias clínicas en fisioterapia. El proyecto está organizado en un monorepo con **backend** (API REST en Django), **frontend** (SPA en Vue 3) y servicios de infraestructura definidos en Docker Compose.

## Estructura del repositorio

```
proyecto_final/
├── backend/
│   ├── config/                     # Settings (base, desarrollo, test)
│   ├── local_apps/historia_clinica/
│   │   ├── models/                 # Usuario, Paciente, Diagnostico, Patologia…
│   │   ├── serializers/
│   │   ├── views/
│   │   └── tests/                  # Pruebas unitarias (modelos, serializers, vistas)
│   ├── requirements/
│   │   └── base.txt
│   └── manage.py
├── frontend/
│   └── src/
│       ├── domain/                 # Entidades: User, Diagnosis, Pathology…
│       ├── application/            # Puertos y casos de uso
│       ├── infrastructure/         # HTTP, mappers, DI container
│       ├── presentation/           # Vistas, componentes, composables, router
│       ├── shared/                 # Constantes, utilidades
│       └── __tests__/              # Pruebas unitarias (Vitest)
├── docker-compose-desarrollo.yml
└── README.md
```

## Tecnologías y versiones

### Backend

| Tecnología | Versión |
|------------|---------|
| Python | 3.6 (imagen `python:3.6-alpine` en Docker) |
| Django | 3.2 |
| Django REST Framework | 3.12.4 |
| django-extensions | 3.2 |
| mysqlclient | 1.4.2.post1 |
| MySQL | 5.7 (imagen oficial en Docker) |
| pytest | 6.2.5 (tests) |
| pytest-django | 4.5.2 (tests) |

### Frontend

| Tecnología | Versión |
|------------|---------|
| Node.js | 22 (imagen `node:22-alpine` en Docker) |
| Vue | ^3.5.32 |
| Vue Router | ^4.5.1 |
| Vite | ^8.0.8 |
| Vitest | ^3.2.3 (tests) |
| @vue/test-utils | ^2.4.6 (tests) |
| jsdom | ^26.1.0 (tests) |

### Herramientas de desarrollo (Docker)

| Servicio | Imagen |
|----------|--------|
| Adminer | `adminer` (interfaz web para MySQL) |

## Requisitos previos

- [Docker](https://www.docker.com/) y Docker Compose v2
- Git



## Ambiente de desarrollo con Docker

```bash
docker compose -f docker-compose-desarrollo.yml up --build
```

Para detener:
```bash
docker compose -f docker-compose-desarrollo.yml down
```

Para reiniciar la base de datos desde cero:
```bash
docker compose -f docker-compose-desarrollo.yml down -v
docker compose -f docker-compose-desarrollo.yml up --build
```

> **Nota:** Si cambias usuario o contraseña en el compose y la conexión falla con *Access denied*, usa `down -v` y vuelve a levantar.

## Autenticación

El sistema usa **Token Authentication** de Django REST Framework.

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/auth/login/` | POST | `{ "username", "password" }` → `{ "token", "user" }` |
| `/auth/logout/` | POST | Invalida el token activo |
| `/auth/me/` | GET | Datos del usuario autenticado |

La respuesta del login incluye el campo `is_staff` que determina los permisos en el frontend.

## Gestión de usuarios

### Crear superusuario (staff) desde consola

```bash
docker exec -it backend-container python ./backend/manage.py createsuperuser
```

### Crear usuario normal desde consola

```bash
docker exec -it backend-container python ./backend/manage.py shell -c "
from local_apps.historia_clinica.models import Usuario
Usuario.objects.create_user(
    email='fisio@ejemplo.com',
    username='fisio1',
    password='pass123',
    documento='12345678',
    first_name='Ana',
    last_name='García',
)
"
```

### Gestión de usuarios desde el frontend

Los usuarios con `is_staff=True` tienen acceso a la sección **Usuarios** (enlace dorado en la barra de navegación), donde pueden:
- Ver todos los usuarios del sistema
- Crear nuevos usuarios (con o sin permisos de staff)
- Editar usuarios existentes (incluyendo cambiar contraseña)
- Activar / desactivar usuarios
- Eliminar usuarios

## API REST

Todos los endpoints requieren header `Authorization: Token <token>`, excepto `/auth/login/`.

| Recurso | Ruta | Permiso |
|---------|------|---------|
| Pacientes | `/pacientes/` | Autenticado |
| Diagnósticos | `/diagnosticos/` | Autenticado |
| Evoluciones | `/evoluciones/` | Autenticado |
| Patologías | `/patologia/` | Autenticado |
| Procedimientos | `/procedimientos/` | Autenticado |
| Usuarios | `/usuarios/` | Solo staff (`is_staff=True`) |

## Permisos y control de acceso

### Backend

- Todos los endpoints usan `IsAuthenticated` por defecto (configurado en `REST_FRAMEWORK.DEFAULT_PERMISSION_CLASSES`).
- El endpoint `/usuarios/` usa `IsAdminUser` (equivalente a `is_staff=True`).

### Frontend

- Las rutas protegidas redirigen a `/login` si no hay sesión activa.
- La ruta `/users` redirige a `/` si el usuario no es staff.
- El enlace "Usuarios" en el nav solo es visible para usuarios staff.

## Pruebas unitarias

### Backend

Las pruebas usan `pytest-django` con SQLite en memoria (sin necesidad de MySQL):

```bash
# Dentro del contenedor
docker exec -it backend-container sh -c "cd /app && pytest local_apps/historia_clinica/tests/ -v"

# O localmente (requiere venv con requirements/test.txt)
cd backend
pytest local_apps/historia_clinica/tests/ -v
```

Cobertura de tests:

| Archivo | Qué prueba |
|---------|------------|
| `test_models.py` | `UsuarioManager`, `Patologia`, `Diagnostico` |
| `test_serializers.py` | `UsuarioSerializer`, `DiagnosticoSerializer`, `PatologiaSerializer` |
| `test_views.py` | Auth endpoints, Patología CRUD, Diagnóstico CRUD, permisos de Usuarios |

### Frontend

Las pruebas usan **Vitest** + **@vue/test-utils** con entorno `jsdom`:

```bash
cd frontend
npm install
npm test              # ejecuta todas las pruebas
npm run test:watch    # modo watch
npm run test:coverage # con reporte de cobertura
```

Cobertura de tests:

| Archivo | Qué prueba |
|---------|------------|
| `domain/User.test.js` | Constructor, `fullName`, `static create` |
| `domain/Diagnosis.test.js` | Constructor, `static create` |
| `domain/Pathology.test.js` | Constructor, `static create` |
| `mappers/diagnosisMapper.test.js` | `diagnosisFromApi`, `diagnosisToApi` |
| `mappers/userMapper.test.js` | `userFromApi`, `userToApi` (password incluido/excluido) |
| `mappers/authMapper.test.js` | `authSessionFromApi`, `authUserFromApi`, campo `is_staff` |

## Servicios y puertos

| Servicio | Contenedor | URL |
|----------|------------|-----|
| Backend (Django) | `backend-container` | http://localhost:8000 |
| Frontend (Vite) | `frontend-container` | http://localhost:5173 |
| MySQL | `dev-physiostory-db` | `localhost:3306` |
| Adminer | `adminer-db-container` | http://localhost:8081 |

## Acceso a Adminer

1. Abrir **http://localhost:8081**
2. Usar las siguientes credenciales:

| Campo | Valor |
|-------|-------|
| Sistema | MySQL |
| Servidor | `db` |
| Usuario | `physiostory` |
| Contraseña | `pspassword` |
| Base de datos | `physiostorydb` |

## Configuración de base de datos

Definida en `docker-compose-desarrollo.yml` y `backend/config/settings/desarrollo.py`:

- **Base de datos:** `physiostorydb`
- **Usuario de aplicación:** `physiostory`
- **Contraseña:** `pspassword`
- **Host interno (Django/Adminer):** `db`
- **Puerto:** `3306`

## Arquitectura frontend (Clean Architecture)

```
domain/          → Entidades puras (User, Diagnosis, Pathology…)
application/     → Puertos (interfaces) y casos de uso (ListResources, SaveResource…)
infrastructure/  → Repositorios HTTP, mappers API ↔ dominio, DI container
presentation/    → Componentes Vue, composables, vistas, router
shared/          → Constantes, utilidades (dateFormat, bloodTypes…)
```

Las dependencias apuntan siempre hacia adentro: `presentation → application → domain`.

## Desarrollo local sin Docker

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements/base.txt
export DJANGO_SETTINGS_MODULE=config.settings.desarrollo
# Ajustar HOST de "db" a "127.0.0.1" en desarrollo.py
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Lineamientos del frontend

- **[frontend/AGENTS.md](./frontend/AGENTS.md)** — convenciones, arquitectura y buenas prácticas
- **`.cursor/rules/frontend.mdc`** — regla de Cursor activa al editar archivos bajo `frontend/`

## Licencia y autoría

Proyecto académico — Universidad Católica de Pereira.
