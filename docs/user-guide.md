# KonBon Board User Guide

This guide walks you through launching the KonBon board, understanding what you see on screen, and managing cards end-to-end directly from the app.

## 1. Start the App
1. Open Terminal and change into the repository:
   ```bash
   cd /Users/hoboprom4/Code/HoboKonbon
   ```
2. Launch the stack (database, API, and web app) with Docker:
   ```bash
   docker compose up -d --build
   ```
   - `konbon-db` (PostgreSQL) stores the board data.
   - `konbon-backend` runs the API, applies migrations, and seeds demo cards.
   - `konbon-frontend` serves the React UI at http://localhost:5173.
3. Visit http://localhost:5173 in your browser. You should see the seeded “KonBon Operational Overview” board.

### One-click launcher
- Double-click `launch-konbon.command` in the project root (or drag it into your Dock) to start Docker and open the board automatically. The script runs the same commands as above and is safe to rerun anytime.

## 2. Navigate the Board
![Board overview showing four workflow columns](../assets/screenshots/board-overview.svg)

- **Columns** represent the main workflow stages (Backlog → In Progress → Review → Complete). Each column header shows the card count.
- **Cards** show the work item title, summary, category badge, tags, owner, and last-updated timestamp.
- **Summary strip** (top of the page) aggregates counts and highlights focus areas pulled from the data.
- **Filter bar** (under the board title) lets you narrow the view:
  - Search by title/summary keywords.
  - Filter by category or owner from drop-down menus.
  - Reset everything with the circular arrow icon.
- **Help button** in the header opens this manual inside the app if you need a refresher.

![Close-up of the filter bar controls](../assets/screenshots/filter-bar.svg)

## 3. Add or Update Cards Inside the App
The KonBon interface now handles card creation, editing, and deletion directly.

1. Click **Add card** in any column to open the editor modal.
2. Complete the fields: title, summary, category, status, owner, tags, and priority. The column dropdown controls where the card will land.
3. Select **Create card** to save. The board refreshes automatically.
4. To make changes later, open the three-dot menu on a card and choose **Edit**. Update the fields and press **Save changes**.
5. To remove a card, pick **Delete** from the same menu and confirm.

![Editing a card directly in the KonBon UI](../assets/screenshots/card-editor.svg)

Changes persist immediately in Postgres, so everyone sees the latest state without leaving the app.

### Bulk Updates or Automation
- For repeatable seed data or schema resets, edit `backend/prisma/seed.ts` and rerun `docker compose up -d --build` to reapply.
- Power users can still run raw SQL or `prisma db execute` commands inside the backend container; see `docs/local-development.md` for database connection details.

## 4. Troubleshooting
- **Can’t reach the site**: confirm Docker containers are running with `docker compose ps`. Restart with `docker compose down && docker compose up -d --build` if needed.
- **Board still shows old cards after edits**: refresh the browser or click **Add card** again to confirm connectivity. If the problem persists, make sure the Postgres container is healthy.
- **Need to wipe and start fresh**: stop the stack and remove the Postgres volume:
  ```bash
  docker compose down
  docker volume rm hobokonbon_konbon-db-data
  docker compose up -d --build
  ```

## 5. What’s Next
- The backlog now focuses on drag-and-drop reordering and real-time collaboration so multiple users can make edits simultaneously.

For any new operators, share this document along with the `docs/local-development.md` setup guide to keep onboarding smooth.
