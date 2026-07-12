# The Pilates Hub

Next.js 15 (App Router) + Prisma + PostgreSQL. Luxury editorial marketing site
with a brand-matched admin CMS at `/admin`.

## Local development

```bash
npm install
cp .env.example .env        # set DATABASE_URL, ADMIN_PASSWORD, AUTH_SECRET

# Postgres via Homebrew (or use docker compose up postgres):
brew services start postgresql@17
createdb pilateshub_dev

npx prisma migrate deploy
npx tsx prisma/seed.ts      # fills the CMS with the default content
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (password = `ADMIN_PASSWORD` from `.env`)

## Admin CMS

Everything on the homepage is editable and appears immediately after saving:
hero copy, weekly schedule, class types, instructors, events, membership
price + benefits, member videos, testimonials, FAQ. Content lives in Postgres;
`lib/content.ts` holds the seed defaults and the shared types, `lib/cms.ts`
reads the database with a fallback to the defaults.

## Production (Docker)

```bash
cp .env.example .env        # real values, strong DB + admin passwords
docker compose up -d --build
```

Startup runs `prisma migrate deploy` and the idempotent seed automatically.
Health check: `GET /api/health`.

## Deploy (server, image on Docker Hub)

```bash
./deploy.sh
```

Backs up the database, pulls `domatoth/pilateshub:latest`, restarts only the
app container, waits for the health check, prunes old images/backups.
# pilates
