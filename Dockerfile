# ── Stage 1: Build (client) ──────────────────────────────────────────
FROM node:20-alpine AS client-builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci --silent
COPY client/ ./
RUN npm run build

# ── Stage 2: Production server ───────────────────────────────────────
FROM node:20-alpine AS production

# Security: run as non-root
RUN addgroup -g 1001 -S nodejs && adduser -S iqp -u 1001
WORKDIR /app

# Server dependencies
COPY server/package*.json ./
RUN npm ci --only=production --silent

# Server source
COPY server/ ./

# Frontend static files (HTML pages)
COPY frontend/ ./public/

# React build
COPY --from=client-builder /app/client/build ./client/build

USER iqp

EXPOSE 5000

ENV NODE_ENV=production

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:5000/api/health || exit 1

CMD ["node", "index.js"]
