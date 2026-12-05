# Blog API

A full-stack blog built for [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-blog-api): one REST API and two separate React front-ends.

- **reader**: the public blog. Read articles, sign up, log in, and comment.
- **admin**: the author's dashboard. Write articles in Markdown, publish or unpublish them, and moderate comments.
- **api**: an Express REST API that both front-ends use.

## Live demo

| App | URL |
|---|---|
| Reader | [reader-seven-nu.vercel.app](https://reader-seven-nu.vercel.app/) |
| Admin | [admin-psi-virid-36.vercel.app](https://admin-psi-virid-36.vercel.app/login) (admin accounts only) |
| API | [blog-api-top-ln5u.onrender.com/articles](https://blog-api-top-ln5u.onrender.com/articles) |

The API runs on Render's free tier, so the first request after a period of inactivity can take up to a minute while the server wakes up.

## Screenshots

| Reader: articles | Reader: comments |
|---|---|
| ![Reader home page with the list of articles](docs/reader-home.jpg) | ![Article comments with the comment box](docs/reader-comments.jpg) |

![Admin dashboard with published and draft articles](docs/admin-dashboard.jpg)

## Features

- Cookie-based JWT authentication (`httpOnly` cookie), with user and admin roles
- Articles with a draft / published workflow, written in Markdown with a live preview
- Comments: readers can add, edit and delete their own comments, and the admin can delete any comment
- Request validation on the server (express-validator) and in the browser (Zod)
- Security middleware: helmet, CORS allowlist, and rate limiting with a stricter limit on login and signup

## Tech stack

| Part | Tools |
|---|---|
| API | Node.js (native TypeScript), Express 5, Prisma 7, PostgreSQL, jsonwebtoken, bcrypt |
| Front-ends | React 19, Vite, TypeScript, React Router, TanStack Query, Tailwind CSS v4, Zod, axios |
| Deployment | API on Render, front-ends on Vercel |

## Project structure

```
api/      Express API (routes → controllers → Prisma queries)
reader/   Public blog (Vite + React)
admin/    Admin dashboard (Vite + React)
```

## Running locally

You need Node.js 24 or newer and a PostgreSQL database.

**1. API**

```bash
cd api
npm install
cp .env.example .env
npx prisma migrate deploy
npm run seed
npm run dev
```

Fill in `.env` (see below) before running the migration. The API runs on `http://localhost:3000`. The seed creates an admin (`admin@example.com`) and a normal user (`user@example.com`), both with the password `password123`.

**2. Front-ends** (in two more terminals)

```bash
cd reader
npm install
cp .env.example .env
npm run dev
```

```bash
cd admin
npm install
cp .env.example .env
npm run dev
```

The reader runs on `http://localhost:5173` and the admin on `http://localhost:5174`. Both send API requests to `/api`, which the Vite dev server forwards to `http://localhost:3000`.

## Environment variables

**api/.env**

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign tokens |
| `CORS_ORIGINS` | Comma-separated list of allowed front-end origins |
| `TRUST_PROXY_HOPS` | Number of proxies in front of the API (default `1`) |

**reader/.env and admin/.env**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL for API requests. Use `/api` (see below). |

## How authentication works across domains

The front-ends call `/api/...` on their own domain. In development, the Vite proxy forwards these requests to the API. In production, a rewrite in `vercel.json` forwards them to the API on Render.

Because the browser only ever talks to the front-end's own domain, the auth cookie is a first-party cookie and works in every browser, including Safari, which blocks third-party cookies.

## API overview

| Method | Route | Access |
|---|---|---|
| POST | `/auth/signup`, `/auth/login` | Public |
| POST | `/auth/logout` | Public |
| GET | `/auth/me` | Logged in |
| GET | `/articles`, `/articles/:id`, `/articles/:id/comments` | Public (published only) |
| POST | `/articles/:id/comments` | Logged in |
| PUT, DELETE | `/comments/:id` | Comment author or admin |
| GET | `/articles/admin`, `/articles/admin/:id`, `/articles/admin/:id/comments` | Admin |
| POST, PUT, DELETE | `/articles`, `/articles/:id` | Admin |
