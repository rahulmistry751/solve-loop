# Course Progress Tracker

A full-stack interactive learning platform where users go through structured courses, access lesson resources, and track their progress lesson-by-lesson.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **MySQL 8** via Docker
- **Prisma 7** ORM with `@prisma/adapter-mariadb`
- **Tailwind CSS v4**

## Getting Started

### 1. Start MySQL

```bash
docker run -d --name solveloop-mysql \
  -e MYSQL_ROOT_PASSWORD=solveloop \
  -e MYSQL_DATABASE=solveloop \
  -p 3307:3306 mysql:8.4
```

### 2. Configure environment

Create `.env`:

```
DATABASE_URL="mysql://root:solveloop@localhost:3307/solveloop"
```

### 3. Set up the database

```bash
npx prisma migrate dev --name init   # create tables
npx prisma db seed                   # load sample course data
```

### 4. Run the dev server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Features

- **Course dashboard** — lists all courses with overall completion percentage and status (Not Started / In Progress / Completed)
- **Lesson viewer** — lesson content, optional video link, and resource links
- **Progress tracking** — per-lesson `completed` flag + `lastViewedAt` timestamp; module and course-level progress bars update in real time
- **Mark as Complete** — toggles a lesson's completed state; the sidebar badge updates immediately
- **Prev / Next navigation** — move sequentially through all lessons across modules
- **Resume** — reopening a course returns to the last-viewed lesson, with a "Continuing where you left off" banner

## Routes

| Route | Description |
|---|---|
| `/` | Course dashboard |
| `/course/[id]` | Lesson viewer for a specific course |
| `GET /api/course` | Full course tree (modules → lessons → resources) |
| `GET /api/progress` | All progress records + last lesson ID for user 1 |
| `POST /api/complete` | Toggle completed on a lesson |
| `POST /api/resume` | Record last-viewed lesson |

## Database Schema

```
Course → Module[] → Lesson[] → LessonResource[]
                              ↓
                        UserProgress (completed, lastViewedAt)
UserState (lastLessonId)
```

All routes hard-code `USER_ID = 1` — no authentication.

## Other Commands

```bash
yarn build            # production build
npx tsc --noEmit      # type-check
npx prisma studio     # visual DB browser
npx prisma generate   # regenerate client after schema changes
```
