# belajar-vibe-coding

Backend starter using **Bun**, **Elysia.JS**, **Drizzle ORM**, and **MySQL**.

## Prerequisites

- [Bun](https://bun.sh/) installed
- A running MySQL instance (for database operations)

## Setup

1. Install dependencies:

   ```bash
   bun install
   ```

2. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

   Update `DATABASE_URL` and `PORT` in `.env` to match your environment.

## Running the Server

- **Development** (auto-reload):

  ```bash
  bun run dev
  ```

- **Production**:

  ```bash
  bun run start
  ```

Default endpoints:
- `GET /` — basic welcome response
- `GET /health` — health check response

## Database Commands (Drizzle Kit)

- `bun run db:generate` — generate SQL migrations from `src/db/schema.ts`
- `bun run db:push` — push schema changes directly to MySQL
- `bun run db:migrate` — apply generated migrations
- `bun run db:studio` — open Drizzle Studio

## Project Structure

```text
.
├── src/
│   ├── db/
│   │   ├── index.ts      # MySQL pool & Drizzle instance
│   │   └── schema.ts     # Drizzle schema definitions
│   └── index.ts          # Elysia.JS server entry point
├── drizzle.config.ts     # Drizzle Kit configuration
├── .env.example          # Environment variable template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```
