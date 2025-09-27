#!/bin/sh

set -e

echo "[backend] Applying database migrations"
if ! npm exec --workspace backend prisma migrate deploy; then
  echo "[backend] prisma migrate deploy failed, attempting prisma db push"
  npm exec --workspace backend prisma db push
fi

echo "[backend] Generating Prisma client"
npm exec --workspace backend prisma generate

echo "[backend] Seeding database"
npm run prisma:seed --workspace backend

echo "[backend] Starting API server"
exec npm run start --workspace backend
