# Teslo Shop API

[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14.3-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)

API de e-commerce desarrollada con NestJS, TypeScript, PostgreSQL y TypeORM. Incluye autenticacion JWT con roles, gestion de productos, carga de imagenes, datos iniciales y mensajeria en tiempo real con Socket.IO.

> Este repositorio contiene la API. La carpeta `Teslo Frontend/` no contiene actualmente una aplicacion frontend implementada.

## Contenido

- [Caracteristicas](#caracteristicas)
- [Tecnologias](#tecnologias)
- [Requisitos](#requisitos)
- [Puesta en marcha](#puesta-en-marcha)
- [Configuracion](#configuracion)
- [API REST](#api-rest)
- [WebSocket](#websocket)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Scripts](#scripts)
- [Pruebas](#pruebas)
- [Consideraciones de produccion](#consideraciones-de-produccion)

## Caracteristicas

- Registro, login y validacion de usuarios con JWT.
- Autorizacion basada en los roles `admin`, `super-user` y `user`.
- CRUD de productos con busqueda por UUID, titulo o slug.
- Paginacion mediante `limit` y `offset`.
- Carga y entrega de imagenes de productos.
- Seed con usuarios y catalogo de ejemplo.
- Gateway Socket.IO para intercambio de mensajes.
- Validacion global de DTOs y documentacion OpenAPI con Swagger.

## Tecnologias

- Node.js 20.x y TypeScript 5.7.
- NestJS 11.
- PostgreSQL 14.3.
- TypeORM, Passport y JWT.
- Socket.IO.
- Jest, Supertest y ESLint.

## Requisitos

- Node.js 20.x y npm.
- Docker Desktop con Docker Compose, o una instancia accesible de PostgreSQL 14.3.
- Variables de entorno configuradas en un archivo `.env` en la raiz.

## Puesta en marcha

1. Instala las dependencias y prepara la configuracion:

```bash
npm install
cp .env.template .env
```

Revisa los valores de `.env` antes de continuar. El archivo es necesario tanto para la API como para Docker Compose.

2. Inicia PostgreSQL con la configuracion incluida:

```bash
docker compose up -d
docker compose ps
```

El compose levanta exclusivamente la base de datos en el servicio `db` (`postgres:14.3`), expuesto en `localhost:5432`, y persiste sus datos en `./postgres`.

3. Inicia la API en desarrollo:

```bash
npm run start:dev
```

La API queda disponible en `http://localhost:3000` y utiliza `/api` como prefijo global.

Para ejecutar una compilacion de produccion:

```bash
npm run build
npm run start:prod
```

## Configuracion

Usa `.env.template` como referencia. Estas son las variables utilizadas por la aplicacion:

| Variable | Descripcion | Valor de referencia |
|---|---|---|
| `STAGE` | Activa SSL de TypeORM cuando vale `prod` | `dev` |
| `DB_HOST` | Host de PostgreSQL | `localhost` |
| `DB_PORT` | Puerto de PostgreSQL | `5432` |
| `DB_NAME` | Nombre de la base de datos | `TesloDB` |
| `DB_USER` | Usuario de PostgreSQL | `martincho` |
| `DB_PASSWORD` | Contrasena de PostgreSQL | Definida en `.env.template` |
| `PORT` | Puerto HTTP de la API | `3000` |
| `HOST_API` | Base publica usada en las URLs de imagenes | `http://localhost:3000/api` |
| `JWT_SECRET` | Secreto para firmar y validar JWT | Definido en `.env.template` |

Ejemplo minimo:

```env
STAGE=dev
DB_HOST=localhost
DB_PORT=5432
DB_NAME=TesloDB
DB_USER=martincho
DB_PASSWORD=change-this-password
PORT=3000
HOST_API=http://localhost:3000/api
JWT_SECRET=change-this-secret
```

La aplicacion habilita CORS y aplica validacion global con `whitelist` y `forbidNonWhitelisted`. TypeORM usa `synchronize: true`, una configuracion apropiada solo para desarrollo.

## API REST

Base URL: `http://localhost:3000/api`

### Autenticacion

| Metodo | Ruta | Acceso |
|---|---|---|
| `POST` | `/auth/register` | Publico |
| `POST` | `/auth/login` | Publico |
| `GET` | `/auth/check-status` | Bearer JWT |
| `GET` | `/auth/private` | Bearer JWT |
| `GET` | `/auth/private2` | JWT + `admin` o `super-user` |
| `GET` | `/auth/private3` | JWT + `admin` |

Registro y login reciben `email`, `password` y `fullName` cuando corresponde. La contrasena debe tener entre 6 y 50 caracteres e incluir mayusculas, minusculas y un numero o simbolo. En rutas protegidas, envia `Authorization: Bearer <token>`.

Ejemplo de registro y login:

```bash
curl -X POST http://localhost:3000/api/auth/register \
	-H 'Content-Type: application/json' \
	-d '{"email":"user@example.com","password":"Password1","fullName":"Example User"}'

curl -X POST http://localhost:3000/api/auth/login \
	-H 'Content-Type: application/json' \
	-d '{"email":"user@example.com","password":"Password1"}'
```

### Productos

| Metodo | Ruta | Acceso |
|---|---|---|
| `POST` | `/products` | Bearer JWT |
| `GET` | `/products?limit=10&offset=0` | Publico |
| `GET` | `/products/:term` | Publico |
| `PATCH` | `/products/:id` | JWT + `admin` |
| `DELETE` | `/products/:id` | Publico actualmente |

Los productos requieren `title`, `sizes` y `gender`; tambien admiten `price`, `description`, `slug`, `stock`, `tags` e `images`. `GET /products/:term` busca por UUID, titulo exacto o slug. La respuesta expone las imagenes como un array de URLs.

### Archivos

| Metodo | Ruta | Acceso |
|---|---|---|
| `POST` | `/files/product` | Publico; multipart field `file` |
| `GET` | `/files/product/:imageName` | Publico |

Se aceptan imagenes con MIME `jpg`, `jpeg`, `png` o `gif`; el nombre se genera con UUID.

### Seed

| Metodo | Ruta | Acceso |
|---|---|---|
| `GET` | `/seed` | JWT + `admin` |

El seed elimina todos los productos y usuarios antes de insertar datos de ejemplo (2 usuarios y 52 productos). Es una operacion destructiva y debe ejecutarse solo en entornos de desarrollo o prueba.

Credenciales incluidas para desarrollo:

| Email | Contrasena | Roles |
|---|---|---|
| `admin@teslo.com` | `Admin123` | `admin` |
| `admin1@teslo.com` | `Admin1234` | `user`, `super` |

> Nota: el seed asigna `super`, pero el rol definido por la aplicacion para ese nivel de acceso es `super-user`. Revisa este valor antes de usar el segundo usuario para probar endpoints protegidos por rol.

## WebSocket

La API incluye un gateway Socket.IO en el namespace por defecto.

- El token se envia durante el handshake en `client.handshake.headers.authentication`.
- Una nueva conexion registra al usuario y desconecta su conexion anterior.
- Evento de entrada: `message-from-client`.
- Evento de salida: `message-from-server`.
- Evento de presencia: `clients-updated`.

Payload de mensaje:

```json
{
	"message": "Hola"
}
```

Las conexiones se mantienen en memoria y no estan preparadas para escalar horizontalmente sin un adaptador compartido.

## Documentacion OpenAPI

Con la API en ejecucion, abre [Swagger UI](http://localhost:3000/api) para consultar endpoints, DTOs, respuestas, codigos HTTP y autenticacion Bearer.

## Estructura del proyecto

```text
src/
|- auth/          Registro, login, JWT, guards y roles
|- products/      Productos, DTOs y entidades relacionadas
|- files/         Upload y entrega de imagenes
|- seed/          Datos iniciales y endpoint de seed
|- messages-ws/   Gateway Socket.IO
|- common/        DTOs compartidos
|- app.module.ts  Composicion de la aplicacion
`- main.ts        Bootstrap, validacion, CORS y Swagger
```

## Scripts

| Comando | Uso |
|---|---|
| `npm run start` | Inicia la API |
| `npm run start:dev` | Desarrollo con watch |
| `npm run start:debug` | Desarrollo con debugger |
| `npm run build` | Compila en `dist/` |
| `npm run start:prod` | Ejecuta la compilacion |
| `npm run format` | Formatea TypeScript |
| `npm run lint` | Ejecuta ESLint y aplica correcciones |
| `npm run test` | Pruebas unitarias |
| `npm run test:e2e` | Pruebas end-to-end |
| `npm run test:cov` | Cobertura |

## Pruebas

Ejecuta la suite unitaria con:

```bash
npm test -- --runInBand
```

Antes de abrir un pull request, valida tambien:

```bash
npm run build
npm run lint
npm run test:e2e -- --runInBand
```

La cobertura actual es limitada. La prueba unitaria existente cubre el login y la prueba e2e requiere actualizarse para reflejar las rutas actuales de la API.

## Consideraciones de produccion

- Desactiva `synchronize: true` y utiliza migraciones antes de desplegar.
- Sustituye todos los secretos y credenciales del archivo `.env.template`.
- Cambia o elimina las credenciales del seed; nunca las uses en un entorno real.
- Restringe CORS y protege o deshabilita el endpoint destructivo `/seed`.
- Revisa el acceso publico actual de `DELETE /products/:id` y `POST /files/product`.
- Los uploads no tienen limite de tamano, rate limiting, antivirus ni persistencia configurada en Docker.
- Existe una inconsistencia conocida entre la ruta donde se guardan uploads (`static/uploads`) y la ruta usada para servir imagenes (`static/products`).
- Configura almacenamiento persistente y una estrategia de backups para PostgreSQL y archivos.
- Define health checks, logging y observabilidad antes de escalar la API.

## Licencia

El proyecto declara licencia `UNLICENSED` en `package.json`.

- synchronize=true es util para desarrollo, pero no debe usarse en produccion.
- Cambiar JWT_SECRET por un valor seguro y robusto.
- Proteger el endpoint de seed en ambientes no locales.
- Revisar politicas de CORS y logs segun entorno de despliegue.