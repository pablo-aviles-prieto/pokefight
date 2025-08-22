FROM node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
WORKDIR /app

# --- Prod deps (runtime) ---
FROM base AS prod-deps
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --prod --frozen-lockfile

# --- Build stage ---
FROM base AS build
ARG VITE_POKEMON_API_ENDPOINT
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# --- Final runtime ---
FROM base
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
# Installing all deps (including dev) so vite exists
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
COPY --from=build /app/dist ./dist
EXPOSE 4173
CMD ["pnpm", "preview"]