#!/bin/bash
set -e

cd /Users/hoboprom4/Code/HoboKonbon

echo "Starting KonBon stack (this may take a moment)..."
docker compose up -d --build

echo "Opening KonBon board in your browser..."
open http://localhost:5173
