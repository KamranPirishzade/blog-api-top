# Blog Admin

The author's dashboard: write articles in Markdown with a live preview, publish or unpublish them, and moderate comments. Only admin accounts can use it.

**Live:** [admin-psi-virid-36.vercel.app](https://admin-psi-virid-36.vercel.app/login)

Part of the [Blog API monorepo](../README.md).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on `http://localhost:5174` |
| `npm run build` | Typecheck and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Serve the production build locally |

## Configuration

Copy `.env.example` to `.env`. `VITE_API_URL=/api` sends API requests through the Vite dev proxy to `http://localhost:3000`. To point the proxy at another address, set `API_PROXY_TARGET` when you start the dev server.

In production, `vercel.json` rewrites `/api/*` to the deployed API and sends every other path to `index.html`, so client-side routes work on reload.

## Structure

```
src/
  api/          request functions (axios)
  hooks/        TanStack Query hooks around the request functions
  components/   feature components, plus generic UI in components/ui
  pages/        one component per route
  schemas/      Zod schemas for forms
  constants/    routes, endpoints, query keys
```
