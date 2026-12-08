# coworking - Gestion de reservas

Sistema web que gestiona reservas de un espacio de coworking de una sala. Permite crear, ver editar y eliminar reservas, evitando que dos reservas se superpongan en el mismo horario. 

Existen dos perfiles de usuario:

Hay dos perfiles de usuario:
- **Administrador:** puede ver y gestionar todas las reservas.
- **Usuario:** solo ve y gestiona sus reservas.

## Tecnologías

- **Backend:** Python, Django, Django REST Framework (autenticación por token), django-cors-headers
- **Base de datos:** MariaDB
- **Frontend:** Angular, Bootstrap (diseño responsive)
## Estructura del proyecto
```
coworking-reservas-/
├── backend/     API REST en Django (apps: config, reservas)
├── frontend/    Aplicación Angular (login, listado y formulario de reservas)
├── database/    Script SQL para crear la base de datos
└── README.md
```
## Requisitos
- Python 3.10.4
- Node.js y npm
- Angular CLI
- MariaDB

## Instalación y ejecución

### 1. Base de datos

Crear la base ejecutando el script `database/crear_tablas.sql` en MariaDB (o dejar que Django cree las tablas con `migrate`).

### 2. Backend

Desde la carpeta `backend/`:

```bash
python -m venv venv
source venv/Scripts/activate
pip install -r requirements.txt
```

Copiar `.env_modelo` como `.env` y completar los datos de conexión a la base. Luego:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

El backend queda en `http://127.0.0.1:8000`.

### 3. Frontend

Desde la carpeta `frontend/`:

```bash
npm install
ng serve
```

La aplicación queda en `http://localhost:4200`.

## Usuarios de prueba

| Usuario  | Contraseña   | Rol     |
|----------|--------------|---------|
| admin    | admin1234    | admin   |
| cliente1 | cliente1234  | usuario |

## Endpoints principales

| Método | Ruta                | Descripción                    |
|--------|---------------------|--------------------------------|
| POST   | `/api/login/`       | Devuelve el token de sesión    |
| GET    | `/api/reservas/`    | Lista las reservas             |
| POST   | `/api/reservas/`    | Crea una reserva               |
| PUT/PATCH | `/api/reservas/{id}/` | Edita una reserva          |
| DELETE | `/api/reservas/{id}/` | Elimina una reserva          |

Las rutas de reservas requieren el header `Authorization: Token <token>`.

## Validaciones

- La cantidad de personas debe ser de al menos una.
- La hora de fin debe ser mayor a la de inicio.
- No se permiten reservas que se superpongan en fecha y horario.

## Autor

Michael David Farias - ISPC Tecnicatura Superior En Desarrollo Web y de Aplicaciones Digitales