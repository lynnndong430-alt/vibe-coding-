# ElysiaJS + Drizzle ORM + MySQL (Bun)

Modular backend starter implementing the architecture planned in [issue.md](./issue.md).

## Stack

- **Runtime & Package Manager:** Bun
- **Framework:** ElysiaJS
- **ORM & Migrations:** Drizzle ORM + Drizzle Kit
- **Database:** MySQL (`mysql2`)

## Project Structure

```text
src/
├── index.ts              # Server bootstrap & graceful shutdown
├── app.ts                # Elysia instance assembly (plugins, error handler, routes)
├── config/               # Environment configuration
├── db/                   # MySQL pool, Drizzle instance, schema registry & seed
├── core/                 # Cross-cutting concerns (errors, plugins, middlewares, types, utils)
└── modules/              # Feature modules (health, users, ...)
tests/                    # Test setup and module tests (`bun test`)
drizzle/migrations/       # Generated Drizzle SQL migrations
```

## Getting Started

1. Install dependencies:
   ```bash
   bun install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `DATABASE_URL` in `.env` with your MySQL credentials.

3. Generate & run Drizzle migrations:
   ```bash
   bun run db:generate
   bun run db:migrate
   ```

4. Start development server:
   ```bash
   bun run dev
   ```

## Scripts

- `bun run dev` — Start development server with watch mode
- `bun run start` — Start production server
- `bun run build` — Bundle application into `dist/`
- `bun run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `bun test` — Run tests with Bun test runner
- `bun run db:generate` — Generate SQL migrations from Drizzle schemas
- `bun run db:migrate` — Apply pending migrations to MySQL
- `bun run db:studio` — Open Drizzle Studio

## Adding a New Module

Create a folder under `src/modules/<feature>/` following the `users` module pattern:

1. `<feature>.schema.ts` — Define MySQL table(s) and re-export from `src/db/schema/index.ts`
2. `<feature>.types.ts` — Define module types and repository port interface
3. `<feature>.repository.ts` — Implement Drizzle queries
4. `<feature>.service.ts` — Implement business logic
5. `<feature>.route.ts` — Define Elysia routes and register in `src/app.ts`
