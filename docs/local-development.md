# Local Development Guide

This walkthrough is written for non-technical operators who need to boot the KonBon stack end-to-end.

## 1. Prerequisites
- Install Docker Desktop (https://www.docker.com/products/docker-desktop/) and make sure it is running.
- Install Node.js 20 or newer from https://nodejs.org/ (choose the LTS installer) and restart your terminal after installation.

## 2. Install Dependencies
From the repository root run:

```bash
npm install
```

That single command fetches everything the backend and frontend need.

## 3. Start the Stack
The repository ships a full Docker recipe under `docker-compose.yml`. Build and launch all services with:

```bash
docker compose up -d --build
```

This starts three containers:
- `konbon-db` (Postgres @ localhost:5432)
- `konbon-backend` (API @ http://localhost:4000, runs migrations and seeding automatically)
- `konbon-frontend` (UI served via Nginx @ http://localhost:5173)

Stop everything later with `docker compose down`.

## 4. Apply Database Schema and Seed Data Manually (optional)
The backend container runs migrations and seeds on boot. If you prefer to drive these steps from your host—for example when developing without Docker—use:

```bash
npm run prisma:migrate:deploy --workspace backend
npm run prisma:seed --workspace backend
```

## 5. Run the App without Docker
To work with hot reload on your host machine, run the frontend and backend together:

```bash
npm run dev
```

- Backend lives at http://localhost:4000
- Frontend lives at http://localhost:5173 and proxies API calls into the backend.

## 6. Linting & Tests
- `npm run lint --workspace backend`
- `npm run test --workspace backend`
- `npm run test --workspace frontend`

Run these before shipping changes to keep quality high.

## 7. Troubleshooting
- **Containers crash on boot**: Check `docker compose logs konbon-backend` and `docker compose logs konbon-frontend` for details. Re-run `docker compose up -d --build` after applying fixes.
- **Database connection errors**: Run `docker compose ps` to make sure `konbon-db` is healthy. Use `docker compose logs db` for diagnostics.
- **Frontend shows bootstrap data**: Confirm that migrations and seeding completed (they run automatically, but you can re-run the commands from step 4).

When in doubt, restart Docker Desktop and rerun steps 3–5.
