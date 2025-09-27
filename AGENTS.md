# Repository Guidelines

## Project Structure & Module Organization
Core runtime code lives in `src/`. Create one folder per agent under `src/agents/<agent-name>` and co-locate orchestrators in `src/workflows/`. Shared logic belongs in `src/shared/`, while configuration schemas go in `configs/`. Tests mirror folders under `tests/` (e.g., `tests/agents/pathfinder.spec.ts`). Store prompt templates, sample payloads, and storyboards in `assets/`. Each new directory should include a short README that explains its purpose.

## Build, Test, and Development Commands
Install dependencies with `npm install`. Run `npm run dev` to boot the local orchestrator with hot reload. `npm run build` emits a production bundle into `dist/`. Use `npm test` for quick unit passes and `npm run test:e2e` for integration journeys. `npm run lint` enforces formatting; add `-- --fix` before committing to auto-resolve minor issues.

## Coding Style & Naming Conventions
All source files are TypeScript with `strict` enabled. Use 2-space indentation, LF line endings, and avoid default exports. Name files in kebab-case (`prompt-router.ts`), functions in camelCase, classes in PascalCase, and constants in SCREAMING_SNAKE_CASE. Keep modules focused; extract helpers once they exceed ~200 lines. Run Prettier through `npm run lint` before opening a PR, and document tricky flows with a comment block at the top of the file.

## Testing Guidelines
Vitest drives unit and integration tests. Place unit tests alongside the mirrored folder in `tests/`, naming them `<feature>.spec.ts`. Use factories in `tests/fixtures/` to create deterministic agent inputs. Maintain >= 85% coverage; check with `npm run coverage`. When tests rely on mock services, document stubs inline and provide example payloads in `assets/mocks/`.

## Commit & Pull Request Guidelines
Commits follow Conventional Commits (`feat:`, `fix:`, `refactor:`). Keep each commit scoped to a single logical change and include a brief rationale in the body. Pull requests must describe the change, link to tracking issues (`#123`), list test commands executed, and attach screenshots or logs when behavior changes. Wait for CI to pass before requesting review and ensure new environment variables are documented in `.env.example`.

## Security & Configuration Tips
Never commit secrets; store local overrides in `.env.local`. Validate external payloads with Zod schemas in `src/shared/validation`. Mask sensitive data in logs and scrub user identifiers before sharing traces. Rotate API keys quarterly, updating `configs/credentials.md` with the rotation date.
