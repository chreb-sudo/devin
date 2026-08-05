# devin

A small full-stack TypeScript task manager used as the reference application for
the Cloud Agent development environment. It is intentionally minimal — no
database or external services — so the environment stays easy to reproduce.

## Stack

- **server** — Express + TypeScript REST API (in-memory task store), tested with Vitest + Supertest.
- **web** — React + Vite + TypeScript single-page app that talks to the API.

The two packages are managed with npm workspaces from the repository root.

## Getting started

```bash
npm install      # install all workspace dependencies
npm run dev       # start the API (:3001) and the web app (:5173) together
```

Then open http://localhost:5173. The Vite dev server proxies `/api/*` to the
API on port `3001`.

## Common commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run the API and web dev servers concurrently. |
| `npm run dev:server` | Run only the API (`http://localhost:3001`). |
| `npm run dev:web` | Run only the web app (`http://localhost:5173`). |
| `npm run build` | Type-check and build both packages. |
| `npm run lint` | Lint both packages with ESLint. |
| `npm run typecheck` | Type-check both packages. |
| `npm test` | Run the API test suite. |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness probe. |
| `GET` | `/api/todos` | List tasks. |
| `POST` | `/api/todos` | Create a task (`{ "title": string }`). |
| `PATCH` | `/api/todos/:id` | Toggle a task's completed state. |
| `DELETE` | `/api/todos/:id` | Delete a task. |

## Cloud Agent environment

`.cursor/environment.json` installs dependencies with `npm ci` and runs the
`server` and `web` dev servers as named terminals.
