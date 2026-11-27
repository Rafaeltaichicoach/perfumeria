# Repository Guide

## Structure

- `client/` is the React 18 single-page app, built and served with Vite. Its routes are defined in `client/src/App.jsx`; reusable UI is in `client/src/components/`, page views in `client/src/views/`, and shared state in `client/src/store/`.
- `backend/` is the Express API. The app and route wiring live under `backend/src/server/`; database access is under `backend/src/server/database/`; API tests are under `backend/src/server/test/`.
- The client and backend have separate `package.json` files. There is no root package script.

## Commands

Run commands from the corresponding package directory:

- Client development server: `npm run dev`
- Client production build: `npm run build`
- Client lint: `npm run lint`
- Backend development server: `npm run dev`
- Backend tests: `npm test`
- Backend production start: `npm start`

## Conventions

- Follow the existing JavaScript Standard Style configuration in each package.
- Keep frontend changes consistent with the existing React Router and context-based state organization.
- Keep API route behavior in the existing routers, controllers, models, and middleware layers instead of adding unrelated application wiring.
- Backend configuration is loaded through `dotenv`; database connectivity uses environment configuration. Never commit `.env` values or include secrets in logs, examples, or test output.
- Run the narrowest relevant lint, build, or test command after changing a package.