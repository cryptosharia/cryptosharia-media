# Dockerfile for CryptoSharia Media
# Multi-stage build: deps -> builder -> prod-deps -> runner

# -----------------------------------------------------------------------------
# Stage 1: Install all dependencies (including devDependencies for build)
# -----------------------------------------------------------------------------
FROM node:22-alpine AS deps
WORKDIR /app

# Install dependencies deterministically
COPY package.json package-lock.json ./
RUN npm ci

# -----------------------------------------------------------------------------
# Stage 2: Compile & Build SvelteKit with adapter-node
# -----------------------------------------------------------------------------
FROM node:22-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build with adapter-node for containerized environment
ENV NODE_ENV=production
ENV ADAPTER=node

RUN npm run build

# -----------------------------------------------------------------------------
# Stage 3: Install production dependencies only (minimal footprint)
# -----------------------------------------------------------------------------
FROM node:22-alpine AS prod-deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

# -----------------------------------------------------------------------------
# Stage 4: Production Runner
# -----------------------------------------------------------------------------
FROM node:22-alpine AS runner
WORKDIR /app

# Runtime configuration
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0
# Trust reverse proxy (Nginx Proxy Manager) header for client IP extraction
ENV ADDRESS_HEADER=x-forwarded-for
ENV XFF_DEPTH=1

# Copy only production dependencies and compiled build artifact
COPY --from=prod-deps --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/build ./build
COPY --from=builder --chown=node:node /app/package.json ./package.json

# Run as non-root user for security hardening
USER node

# Port 3000 used inside container (connected via cryptosharia_proxy network)
EXPOSE 3000

# Container healthcheck using Node built-in fetch
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

# Start the standalone Node server
CMD ["node", "build"]
