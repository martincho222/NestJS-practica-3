# Teslo Shop API

[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Licencia](https://img.shields.io/badge/Licencia-UNLICENSED-lightgrey)](./package.json)
[![CI](https://img.shields.io/badge/CI-Not%20Configured-lightgrey)](#)

API REST para e-commerce construida con NestJS, PostgreSQL, TypeORM y autenticacion JWT.

## Tabla de Contenidos

- [Resumen](#resumen)
- [Stack Tecnologico](#stack-tecnologico)
- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Variables de Entorno](#variables-de-entorno)
- [Ejecucion Local](#ejecucion-local)
- [Ejecucion con Docker](#ejecucion-con-docker)
- [Documentacion Swagger](#documentacion-swagger)
- [Tabla de Endpoints](#tabla-de-endpoints)
- [Modulos y Funcionalidades](#modulos-y-funcionalidades)
- [Scripts Disponibles](#scripts-disponibles)
- [Flujo Recomendado de Desarrollo](#flujo-recomendado-de-desarrollo)
- [Notas de Produccion](#notas-de-produccion)

## Resumen

Este proyecto expone endpoints para:

- autenticacion y autorizacion por roles
- gestion de productos
- carga y consulta de imagenes
- inicializacion de datos con seed

La API usa un prefijo global en rutas:

- Base URL: http://localhost:3000/api

## Stack Tecnologico

- NestJS 11
- TypeScript
- PostgreSQL 14
- TypeORM
- Passport + JWT
- class-validator y class-transformer
- Swagger (OpenAPI)

## Arquitectura del Proyecto

Estructura principal en src:

- auth: login, registro, guardas JWT, autorizacion por roles
- products: CRUD de productos y relacion con imagenes
- files: upload de archivos y entrega de imagenes estaticas
- seed: carga de datos de ejemplo
- common: DTOs compartidos

Detalles tecnicos relevantes:

- Prefijo global de API configurado en main.ts: api
- Validacion global activa con whitelist y forbidNonWhitelisted
- Swagger inicializado en la ruta api
- TypeORM configurado con autoLoadEntities y synchronize=true (entorno de desarrollo)

## Variables de Entorno

Usa como base el archivo .env.template y crea tu archivo .env en la raiz.

Variables requeridas:

| Variable | Descripcion | Ejemplo |
|---|---|---|
| DB_HOST | Host de PostgreSQL | localhost |
| DB_PORT | Puerto de PostgreSQL | 5432 |
| DB_NAME | Nombre de base de datos | teslodb |
| DB_USER | Usuario de PostgreSQL | postgres |
| DB_PASSWORD | Contrasena de PostgreSQL | 123456 |
| PORT | Puerto HTTP de la API | 3000 |
| HOST_API | URL base publica para construir URLs de archivos | http://localhost:3000/api |
| JWT_SECRET | Secreto para firma de tokens JWT | super-secret-key |

Ejemplo de .env:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=teslodb
DB_USER=postgres
DB_PASSWORD=123456

PORT=3000
HOST_API=http://localhost:3000/api
JWT_SECRET=change-me
```

## Ejecucion Local

1. Clonar el repositorio.

```bash
git clone <url-del-repositorio>
cd teslo-shop
```

2. Instalar dependencias.

```bash
npm install
```

3. Crear y completar .env a partir de .env.template.

4. Levantar PostgreSQL (con Docker recomendado).

```bash
docker compose up -d
```

5. Levantar la API en modo desarrollo.

```bash
npm run start:dev
```

6. Ejecutar seed inicial de datos (opcional, recomendado en primera corrida).

Nota: este endpoint requiere JWT con rol admin.

```bash
curl -H "Authorization: Bearer <token>" http://localhost:3000/api/seed
```

## Ejecucion con Docker

El proyecto incluye docker-compose.yaml para la base de datos PostgreSQL.

Comandos utiles:

```bash
docker compose up -d
docker compose ps
docker compose down
```

Servicio definido:

- db (postgres:14.3)
- puerto local 5432
- volumen persistente en ./postgres

## Documentacion Swagger

La documentacion OpenAPI se genera automaticamente con decorators de NestJS.

- Swagger UI: http://localhost:3000/api

Incluye:

- endpoints por modulo
- DTOs de request
- DTOs de response (incluyendo respuestas personalizadas, por ejemplo autenticacion con token)
- codigos de estado y seguridad bearer auth

## Tabla de Endpoints

Base URL: http://localhost:3000/api

| Modulo | Metodo | Ruta | Auth requerida |
|---|---|---|---|
| Auth | POST | /auth/register | Publica |
| Auth | POST | /auth/login | Publica |
| Auth | GET | /auth/check-status | Bearer JWT |
| Auth | GET | /auth/private | Bearer JWT |
| Auth | GET | /auth/private2 | Bearer JWT + Rol: admin o superUser |
| Auth | GET | /auth/private3 | Bearer JWT + Rol: admin |
| Products | POST | /products | Bearer JWT |
| Products | GET | /products | Publica |
| Products | GET | /products/:term | Publica |
| Products | PATCH | /products/:id | Bearer JWT + Rol: admin |
| Products | DELETE | /products/:id | Publica |
| Files | POST | /files/product | Publica |
| Files | GET | /files/product/:imageName | Publica |
| Seed | GET | /seed | Bearer JWT + Rol: admin |

Notas:

- En los endpoints con Bearer JWT, enviar el token en el header Authorization.
- En los endpoints con rol, el usuario autenticado debe tener el rol solicitado.

## Modulos y Funcionalidades

### Auth

- Registro de usuario
- Login con JWT
- Verificacion de estado de autenticacion
- Endpoints privados con control por rol

### Products

- Crear producto (autenticado)
- Listar productos con paginacion (limit, offset)
- Buscar por id, slug o title
- Actualizar producto (admin)
- Eliminar producto

### Files

- Upload multipart de imagen para producto
- Endpoint de consulta/entrega de imagen

### Seed

- Resetea tablas y carga datos de ejemplo

## Scripts Disponibles

```bash
npm run start         # inicia aplicacion
npm run start:dev     # desarrollo con watch
npm run start:debug   # debug con watch
npm run build         # compila a dist
npm run start:prod    # ejecuta build
npm run lint          # eslint
npm run test          # unit tests
npm run test:e2e      # e2e tests
npm run test:cov      # cobertura
```

## Flujo Recomendado de Desarrollo

1. Levantar DB con Docker.
2. Levantar API con start:dev.
3. Cargar seed inicial.
4. Probar endpoints desde Swagger.
5. Validar cambios con build y lint antes de commit.

## Notas de Produccion

- synchronize=true es util para desarrollo, pero no debe usarse en produccion.
- Cambiar JWT_SECRET por un valor seguro y robusto.
- Proteger el endpoint de seed en ambientes no locales.
- Revisar politicas de CORS y logs segun entorno de despliegue.