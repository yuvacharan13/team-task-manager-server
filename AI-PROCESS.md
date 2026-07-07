# AI Process Log

> Living document — updated incrementally as work proceeds. Not reconstructed at the end.

**Project:** Team Task Manager Server  
**Last updated:** 2026-07-08  
**Maintainer:** Yuvacharan (+ AI pair)

---

## Tools

| Tool | Role in this project |
|------|----------------------|
| **Cursor** (Agent / Auto router) | Primary AI pair-programmer for architecture design, file scaffolding, config generation, TypeScript fixes, and build verification |
| **Cursor Shell** | Ran `npm install`, `npm run build`, `npm run db:push`, `npm test` |
| **Cursor file tools** | Read/write project files, glob search |

**Not used (this session):** Claude Code, GitHub Copilot, ChatGPT, v0, Windsurf, or other external AI tools.

---

## Prompts

### Prompt 1 — Initial architecture scaffold (verbatim)

> You are acting as a Senior Backend Engineer and Software Architect.
>
> Your goal is NOT to quickly generate a CRUD backend.
>
> Your goal is to create a production-quality backend architecture that demonstrates clean code, scalability, security, maintainability, and good engineering practices suitable for a senior-level take-home assessment.
>
> Think carefully before generating code.
>
> [Full spec: stack (Node/Express/TS/Prisma/SQLite/JWT/Zod/etc.), layered architecture, DB schema, auth placeholder, task placeholder, validation, error handling, security, testing setup, output format requiring explanation then code generation]
>
> The project should compile successfully after npm install.

**Outcome:** Success. Full project scaffold generated; `npm install`, `npm run build`, `npm run db:push`, and `npm test` all passed after agent self-corrections.

---

### Prompt 2 — AI process documentation (verbatim)

> Maintain AI-PROCESS.md in the repo root, updated as you go — not reconstructed at the end. It must include:
> [Sections: Tools, Prompts, Skills/commands, MCP servers, Plugins/extensions, Interventions, Time log]

**Outcome:** In progress (this file).

---

### Prompt 3 — Logout auth middleware bug (verbatim)

> Verify this issue exists and fix it:
>
> The `/logout` endpoint does not have the `authenticate` middleware applied, yet the controller handler attempts to extract `req.user?.id`. Although the `authenticate` middleware is currently a placeholder that doesn't validate, the logout endpoint semantically requires authentication to identify which user is logging out. This inconsistency will cause failures when the authentication middleware is properly implemented.

**Outcome:** Confirmed and fixed.

---

## Skills / Commands

### User rules applied (from Cursor settings)

| Rule | How it was used |
|------|-----------------|
| `committing-changes-with-git` | Not triggered — no commit requested |
| `creating-pull-requests` | Not triggered — no PR requested |
| General user rules | Strict TS, minimal scope, no over-engineering, match conventions, useful tests only |
| Communication rules | Code citations format, markdown links, concise prose |

### Agent skills available but **not** invoked this session

- `babysit`, `canvas`, `create-hook`, `create-rule`, `create-skill`, `loop`, `sdk`, `split-to-prs`, `statusline`, `update-cursor-settings`

None were relevant to backend scaffolding.

### Custom project instructions

- No `CLAUDE.md`, `.cursorrules`, or `AGENTS.md` in repo at time of writing.

---

## MCP Servers

| Server | Used? | Purpose |
|--------|-------|---------|
| — | No | No MCP servers were connected or used this session |

All work was done via Cursor built-in tools (file I/O, shell, grep/glob).

---

## Plugins / Extensions

| Plugin / extension | Used? | Notes |
|--------------------|-------|-------|
| Cursor IDE (Agent mode) | Yes | Default agent with Auto model router |
| ESLint / Prettier (project devDeps) | Yes | Config files generated; not run interactively via IDE extension |
| Prisma (CLI via npm) | Yes | `prisma generate` (postinstall), `prisma db push` |

No third-party Cursor agent plugins or Copilot extensions reported.

---

## Interventions

Places where AI output was overridden, corrected, or rejected — by the agent or would-be reviewer.

| # | What was wrong | How it was caught | Fix applied |
|---|----------------|-------------------|-------------|
| 1 | `auth.service.ts` imported `../../schemas/auth` (wrong relative path) | `tsc` error TS2307 | Changed to `../schemas/auth` |
| 2 | `task.dto.ts` imported `../schemas/tasks` (wrong path from `dtos/`) | `tsc` error TS2307 | Changed to `../../schemas/tasks` |
| 3 | `jwt.util.ts` — `match[2]` possibly `undefined` under `noUncheckedIndexedAccess` | `tsc` error TS2538 | Added explicit `unit` guard before use |
| 4 | `TasksService` constructor injected `repository` but never read | `tsc` error TS6138 | Removed unused constructor (placeholder service) |
| 5 | `health.routes.ts` initially re-exported `apiRoutes` from `./index` (circular) | Caught during implementation review | Split health route into its own router file |
| 6 | `package.json` edit accidentally dropped `@types/bcrypt` when adding `@eslint/js` | Noticed before second install | Restored `@types/bcrypt` |
| 7 | `tests/helpers/test-app.ts` import `../src/app` (wrong path) | Vitest module resolution failure | Changed to `../../src/app` |
| 8 | Tests loaded `src/config/env.ts` without `.env` → `process.exit(1)` | Vitest stderr: missing `DATABASE_URL`, JWT secrets | Added `import 'dotenv/config'` to `tests/setup.ts` |
| 9 | `/logout` missing `authenticate` middleware while controller reads `req.user?.id` | User code review / bug report | Added `authenticate` to logout route; controller now throws `AppError` if `req.user` absent (no silent `''` fallback) |
| 10 | ESLint `'process' is not defined` in `server.ts` | User IDE lint / ESLint | Added `globals` package; configured `globals.node` in `eslint.config.mjs`; removed unnecessary `async` on `shutdown` |

**User interventions this session:** #9 — user flagged logout auth middleware inconsistency.

---

## Time Log (rough)

| Phase | Hours | Notes |
|-------|-------|-------|
| Requirements review & architecture planning | ~0.5 | Layered design, folder map, dependency rationale |
| Config & tooling (`package.json`, tsconfig, eslint, prettier, vitest) | ~0.25 | |
| Prisma schema + database layer | ~0.25 | User, RefreshToken, Task models |
| Core infra (errors, middleware, utils, env) | ~0.5 | |
| Auth module placeholders + JWT/password utils | ~0.25 | |
| Tasks module placeholders + DTOs/schemas | ~0.25 | |
| App entry, routes, README | ~0.15 | |
| Build/test fixes & verification | ~0.25 | `npm install`, `build`, `db:push`, `test` |
| AI-PROCESS.md (this file) | ~0.15 | |
| **Total (session 1)** | **~2.5 h** | Single Cursor agent session |

---

## Session Changelog

### 2026-07-08 — Session 1: Architecture scaffold

- Created full `src/` layered structure (auth, tasks, users modules)
- Generated Prisma schema (SQLite), all config files, `.env.example`, `.gitignore`
- Placeholder auth + task routes/controllers/services/repositories (no CRUD logic)
- Zod schemas, validation middleware, global error handler, security middleware
- Vitest + Supertest example test (skipped)
- Verified: `npm run build` ✅, `npm run db:push` ✅, `npm test` ✅ (1 skipped)

**Next planned work (not started):** Implement auth, then task CRUD, then real tests.

### 2026-07-08 — Session 1 (cont.): Logout auth middleware fix

- Verified: `POST /api/auth/logout` had no `authenticate` middleware despite controller using `req.user`
- Fixed route order: `authenticate` → `validate(refreshTokenSchema)` → `authController.logout`
- Hardened controller: explicit `AppError` 401 if `req.user` missing (replaces `req.user?.id ?? ''`)
