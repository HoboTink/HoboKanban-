# KonBon Backend

## Overview
This package exposes the KonBon API. It is an Express service wired to Prisma for data access and ships the operational boards module that fronts the Kanban experience consumed by the frontend.

## Development Setup
- Install dependencies from the repository root with `npm install`.
- Run the backend in watch mode via `npm run dev --workspace backend`.
- Environment variables are validated through `src/config/env.ts`; provide overrides in `.env.local` if you need custom ports or database URLs.

## Database & Prisma
- Prisma models live in `prisma/schema.prisma`. Migrations target PostgreSQL and assume the default URL `postgresql://postgres:postgres@localhost:5432/konbon` unless overridden.
- Apply committed migrations with `npm run prisma:migrate:deploy --workspace backend` once a database is available.
- Generate new migrations during development with `npm run prisma:migrate --workspace backend` after updating the Prisma schema.

## Seed Data
- Demo data for the KonBon operational board is codified in `prisma/seed.ts`.
- Run `npm run prisma:seed --workspace backend` after migrations to upsert the board, four workflow columns, and five sample work cards tied to named owners.
- Until a database is reachable, the `/api/boards` routes fall back to the same bootstrap dataset so the frontend can remain interactive during local development.

## Testing
- Execute `npm run test --workspace backend` for the Jest test suite.
- The current coverage only exercises environment configuration; expand this area as new modules land.

## Troubleshooting
- If the API responds with stubbed data, verify the database connection and re-run the seed job.
