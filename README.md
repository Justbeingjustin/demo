# Launchboard

Next.js 16 starter with:

- Supabase email/password auth
- Protected dashboard routes
- API route handlers for `projects` and `settings`
- Embedded Swagger UI at `/docs`
- shadcn-style UI components

## Setup

1. Copy `.env.example` to `.env.local`.
2. Add your Supabase project URL and publishable key.
3. Run the SQL in [supabase/schema.sql](/Users/chad/.openclaw/workspace/demo/supabase/schema.sql).
4. Start the app with `npm run dev`.

## Routes

- `/` home page with login and account creation
- `/dashboard/projects` protected dashboard projects view
- `/dashboard/settings` protected dashboard settings view
- `/docs` Swagger UI for the API

## API

- `GET /api/health`
- `GET /api/openapi`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/settings`
- `PATCH /api/settings`
