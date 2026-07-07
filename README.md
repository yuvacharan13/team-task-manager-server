# Team Task Manager — Backend

Production-quality REST API backend for a Team Task Manager application.

## Stack

- Node.js + Express + TypeScript
- Prisma ORM + SQLite
- JWT authentication (architecture prepared)
- Zod validation
- Vitest + Supertest

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

Server runs at `http://localhost:3000`.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm start` | Run compiled production build |
| `npm test` | Run tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run db:push` | Push Prisma schema to SQLite |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register user (placeholder) |
| POST | `/api/auth/login` | Login (placeholder) |
| POST | `/api/auth/refresh` | Refresh tokens (placeholder) |
| POST | `/api/auth/logout` | Logout (placeholder) |
| GET | `/api/tasks` | List tasks (placeholder) |
| GET | `/api/tasks/:id` | Get task (placeholder) |
| POST | `/api/tasks` | Create task (placeholder) |
| PATCH | `/api/tasks/:id` | Update task (placeholder) |
| DELETE | `/api/tasks/:id` | Delete task (placeholder) |

## Architecture

Layered architecture: **Routes → Controllers → Services → Repositories → Prisma**

See source under `src/` for module structure.
