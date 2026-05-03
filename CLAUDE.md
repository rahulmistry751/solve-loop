# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
yarn dev          # start dev server (http://localhost:3000)
yarn build        # production build
npx tsc --noEmit  # type-check without emitting

# Database
npx prisma migrate dev --name <name>   # create and apply a migration
npx prisma generate                    # regenerate client after schema changes
npx prisma db seed                     # seed sample course data
npx prisma studio                      # visual DB explorer
```

MySQL runs in Docker on port 3307. Start it with:
```bash
docker run -d --name solveloop-mysql -e MYSQL_ROOT_PASSWORD=solveloop -e MYSQL_DATABASE=solveloop -p 3307:3306 mysql:8.4
```

`DATABASE_URL` in `.env` must be set before running migrations or the app. Current value: `mysql://root:solveloop@localhost:3307/solveloop`.

## Architecture

**Data flow:** `app/page.tsx` (Server Component) fetches the full course tree from Prisma at request time and passes it to `SolveLoopApp` as `initialCourses`. That client component fetches `/api/progress` on mount, then owns all mutable state (active lesson, progress records). All user actions (attempt, hint, solve, resume) fire POST requests and optimistically update local state via `updateProgress`.

**Prisma 7 specifics (breaking from Prisma 5/6):**
- The schema `datasource db` block has **no `url` field** — the URL lives only in `prisma.config.ts` (used by the CLI). Adding `url` to the schema will cause a validation error.
- `PrismaClient` must be constructed with `{ adapter }` — connectionless instantiation is not allowed.
- MySQL connections go through `@prisma/adapter-mariadb` + the `mariadb` npm package. The adapter accepts a `mysql://` URL and rewrites it to `mariadb://` internally.
- Generated client lives at `app/generated/prisma/` (not the default `node_modules/.prisma`). Import as `@/app/generated/prisma/client`.
- `lib/prisma.ts` is the singleton — always import `prisma` from there, never instantiate `PrismaClient` directly in app code.

**Completion logic** (`lib/completion.ts`) is the single source of truth for lesson state. Never inline this logic elsewhere:
- `NOT_STARTED` → 0 attempts
- `INCOMPLETE` → attempted, not solved
- `ASSISTED` → solved but `usedHint === true` OR `attempts > 2`
- `MASTERED` → solved, `attempts <= 2`, no hint

**API routes** (`app/api/*/route.ts`) all hard-code `USER_ID = 1` (no auth). Each returns the updated `UserProgress` record directly so the client can call `updateProgress()` with the response.

**Hint reveal** is client-only state in `LessonPanel` (`hintsRevealed` counter). Calling `onHint()` only persists the `usedHint` flag once — subsequent reveals within the same session don't re-fire the API.

**Seed** (`prisma/seed.ts`) is run via `tsx` as configured in `prisma.config.ts` `migrations.seed`. It creates the "JavaScript Fundamentals" course (3 lessons, 2 hints each).
