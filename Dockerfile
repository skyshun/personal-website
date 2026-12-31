# Multi-stage zero-dependency container for Google Cloud Run
FROM node:22-alpine AS builder

WORKDIR /app
ARG SITE_URL=https://skyshun-726978830177.asia-east1.run.app
ENV SITE_URL=${SITE_URL}

COPY package.json ./
COPY src ./src
COPY scripts ./scripts

RUN node scripts/build.mjs

FROM node:22-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=8080

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=builder --chown=appuser:appgroup /app/package.json ./
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --chown=appuser:appgroup src/data ./src/data
COPY --chown=appuser:appgroup server ./server

USER appuser
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:${PORT}/api/health || exit 1

CMD ["node", "server/index.mjs"]
