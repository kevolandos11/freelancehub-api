# FreelanceHub API

API en NestJS para publicar servicios freelance. Los usuarios autenticados (JWT)
publican servicios; cualquier visitante explora el catálogo público sin token.

## Stack

NestJS · TypeORM · PostgreSQL · JWT (Passport) · Swagger

## Configuración

1. Crear la base de datos en PostgreSQL:

   ```sql
   CREATE DATABASE freelancehub;
   ```

2. Revisar el archivo `.env` en la raíz:

   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=postgres
   DB_NAME=freelancehub
   JWT_SECRET=secreto_del_parcial_freelancehub
   JWT_EXPIRES=1d
   PORT=3000
   ```

3. Instalar dependencias y correr:

   ```bash
   npm install
   npm run start:dev
   ```

Al arrancar, un **seed** crea automáticamente dos freelancers (password `123456`):

- `ana@freelancehub.com`
- `luis@freelancehub.com`

## Endpoints

| Método | Ruta               | Auth   | Descripción                                         |
| ------ | ------------------ | ------ | --------------------------------------------------- |
| POST   | `/auth/login`      | No     | Login simulado, devuelve `access_token` (JWT)       |
| GET    | `/public/services` | No     | Catálogo público (título, categoría, precio, autor) |
| POST   | `/services`        | Bearer | Publica un servicio (el autor sale del token)       |

Documentación interactiva (Swagger): **http://localhost:3000/api**

## Ejemplo de uso

```bash
# 1. Login -> copiar el access_token
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ana@freelancehub.com","password":"123456"}'

# 2. Publicar un servicio (usar el token del paso anterior)
curl -X POST http://localhost:3000/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Diseño de logo","category":"Diseño","description":"3 propuestas","price":50}'

# 3. Ver el catálogo público
curl http://localhost:3000/public/services
```

## Estructura

```
src/
├── auth/        # JWT: login, estrategia, guard, módulo
├── users/       # Entidad User (freelancer)
├── services/    # Entidad Service, DTO, controlador protegido y módulo
├── public/      # Controlador público (GET /public/services)
├── seed/        # Inserta freelancers al arrancar
├── app.module.ts
└── main.ts      # Swagger + ValidationPipe
```
