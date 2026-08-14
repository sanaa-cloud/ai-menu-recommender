# AGENTS.md

## Project context

This workspace is a small Node.js backend that uses Express, CORS, dotenv, and the Google Generative AI SDK. The project is intentionally minimal and currently centered around a single server entry point in `index.js` plus supporting data in `data.js`.

## How to work in this repo

- Keep the project lightweight: prefer small, readable Express routes and helper functions over large monolithic files.
- Use CommonJS patterns unless the codebase explicitly switches away from them. The package is configured with `"type": "commonjs"`.
- Treat `.env` as local-only configuration and do not commit secrets or generated credentials.
- When adding dependencies, prefer the smallest package that solves the problem and update `package.json` accordingly.

## Run and validate

- Install dependencies if needed: `npm install`
- Start the server: `node index.js`
- There is no meaningful automated test suite yet. If you add one, keep the command simple and update the `test` script in `package.json` rather than introducing a new framework without need.

## File map

- `index.js`: likely the application bootstrap/server entry point
- `data.js`: likely the app model or static/mock data source
- `package.json`: runtime dependencies and scripts
- `.env`: local configuration values such as API keys

## Coding conventions

- Avoid rewriting the app structure unless the change clearly requires it.
- Preserve existing environment-variable usage and existing middleware order when editing the server setup.
- Keep logs and debugging output concise; do not leave noisy console output in production paths.
- Prefer explicit, well-named route handlers and configuration constants over magic values.

## Safety notes

- Do not overwrite `.env`, lockfiles, or dependency manifests unless the task explicitly requires it.
- Before introducing a new tool or framework, check whether the existing stack already solves the problem.
- Keep edits focused on the task and avoid unrelated refactors.
