# syntax=docker/dockerfile:1

# ── Build fázis ──────────────────────────────────────────────────
FROM node:20-slim AS builder
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

# Prisma client generálás (build-időben dummy DATABASE_URL elég)
ENV DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy?schema=public"
ENV NEXT_TELEMETRY_DISABLED=1
# Kis RAM-ú szerveren a V8 alapértelmezett heap-limitje kevés a buildhez;
# a nagyobb heap a swapból kiszolgálható.
ENV NODE_OPTIONS="--max-old-space-size=1536"
RUN sh -c "unset NODE_ENV && npx prisma generate && npm run build"

# ── Futtató fázis ────────────────────────────────────────────────
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN apt-get update && apt-get install -y --no-install-recommends \
    wget openssl ca-certificates && rm -rf /var/lib/apt/lists/*

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# A standalone build önhordó (saját minimál node_modules-szal)
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Migrációhoz és seedhez kellő fájlok
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/lib ./lib
COPY --from=builder /app/package.json ./package.json

# Csak az induláskor szükséges eszközök (prisma CLI + tsx); a teljes
# node_modules másolása háromszorosára hizlalná az image-et.
RUN npm install --no-save prisma@6.19.1 tsx@^4 && npm cache clean --force

# Indító szkript + futásidejű képfeltöltések könyvtára
COPY --from=builder /app/docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh && \
    mkdir -p /app/uploads && chown nextjs:nodejs /app/uploads

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

ENTRYPOINT ["/app/docker-entrypoint.sh"]
