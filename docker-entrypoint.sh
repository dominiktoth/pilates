#!/bin/sh
set -e

echo "=== Running database migrations ==="
if npx prisma migrate deploy; then
    echo "=== Migrations completed successfully ==="
else
    echo "=== Migration FAILED! Aborting startup ==="
    echo "Check migration status with: npx prisma migrate status"
    exit 1
fi

echo "=== Seeding defaults (idempotent) ==="
npx tsx prisma/seed.ts || echo "=== Seed skipped ==="

echo "=== Starting Next.js application ==="
exec node server.js
