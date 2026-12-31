# Node API Boilerplate

A reusable, Docker-free REST API starter built with Node.js, Express 5, PostgreSQL, Prisma 7, Zod, JWT, bcrypt, Vitest and Supertest. PostgreSQL runs directly on your computer or on a hosted PostgreSQL provider; Docker is not required.

## Requirements

- Node.js 24 (Node 22.12+ is the minimum supported version)
- npm
- PostgreSQL installed locally, or a reachable hosted PostgreSQL database

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment variables

Copy `.env.example` to `.env` and update `DATABASE_URL` to match your PostgreSQL username, password, host, port and database name. Generate a strong JWT secret with the command below.

```bash
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Put the generated value in `JWT_SECRET` in `.env`. Create the PostgreSQL database named in `DATABASE_URL` before running migrations. For example, from `psql` as a PostgreSQL administrator: `CREATE DATABASE node_api_starter;`.

## 3. Generate Prisma Client and migrate

```bash
npm run db:generate
npm run db:migrate
```

Prisma Client is generated into `generated/prisma`. The Prisma CLI configuration is JavaScript (`prisma.config.js`), and the generator uses `prisma-client-js`, so application code remains JavaScript.

## 4. Start the API

```bash
npm run dev
```

The API defaults to `http://localhost:3000`. Check `GET /api/v1/health`.

## Testing

Tests use a separate PostgreSQL database whose name **must end in `_test`**. They delete test records, and the test setup refuses to run if `DATABASE_URL` does not point to a database with that suffix. Never point the test environment at your development or production database.

1. Copy `.env.test.example` to `.env.test`.
2. Create the database named in its `DATABASE_URL` (for example, `node_api_starter_test`).
3. Apply migrations and run tests:

```bash
cp .env.test.example .env.test
npm run db:test
npm run test:run
```

For watch mode, run `npm test`.

## Scripts

| Command                | Purpose                              |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start in Node watch mode             |
| `npm start`            | Start the API                        |
| `npm test`             | Run Vitest in watch mode             |
| `npm run test:run`     | Run tests once                       |
| `npm run lint`         | Check JavaScript with ESLint         |
| `npm run format`       | Format files with Prettier           |
| `npm run format:check` | Check formatting                     |
| `npm run db:generate`  | Generate Prisma Client               |
| `npm run db:migrate`   | Create/apply a development migration |
| `npm run db:deploy`    | Apply committed migrations           |
| `npm run db:studio`    | Open Prisma Studio                   |

## API endpoints

| Method | Path                    | Purpose                    |
| ------ | ----------------------- | -------------------------- |
| GET    | `/api/v1/health`        | Health check               |
| POST   | `/api/v1/auth/register` | Register an account        |
| POST   | `/api/v1/auth/login`    | Log in                     |
| GET    | `/api/v1/auth/me`       | Get the authenticated user |

Registration and login accept JSON shaped like `{ "email": "ada@example.com", "password": "a-long-password" }`. The `/me` endpoint requires `Authorization: Bearer <token>`.

## Architecture

```text
src/
  config/        Environment configuration and validation
  controllers/   HTTP request/response handling
  lib/           Prisma client and shared utilities
  middleware/    Authentication, validation and error handling
  routes/        API version and endpoint registration
  schemas/       Zod request schemas
  services/      Business logic and database operations
  app.js         Express application setup
  server.js      HTTP server startup and shutdown
prisma/          Database schema and migrations
tests/           Automated API tests
```

Request flow: **route → middleware → controller → service → Prisma → PostgreSQL**. Controllers handle HTTP concerns; services implement application operations and access the database.

## Adding a feature

1. Add or update a model in `prisma/schema.prisma` and run `npm run db:migrate`.
2. Add a Zod schema in `src/schemas/`.
3. Add business operations in `src/services/`.
4. Add HTTP handlers in `src/controllers/`.
5. Register endpoints in a router under `src/routes/v1/`.
6. Add automated tests.

## Before production

Review secret management, CORS origins, HTTPS and database access. Add rate limiting to authentication endpoints, structured logging, monitoring, and a deliberate token revocation/refresh strategy before deploying a public production API.

## Docker

Docker and Docker Compose are not used or required by this repository. PostgreSQL must be installed locally or provided by a hosted database service. GitHub Actions uses its own hosted CI environment for automated checks; no local Docker installation is needed.
