FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .

# Built into the pages, so none of these may be a secret.
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_GROWTH_MONSTER_ENABLED=false
ARG TOOLS_URL=http://127.0.0.1:4390
# Where the build reads the blog posts from. The running site uses .env.local.
ARG INTERNAL_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_GROWTH_MONSTER_ENABLED=$NEXT_PUBLIC_GROWTH_MONSTER_ENABLED \
    TOOLS_URL=$TOOLS_URL \
    INTERNAL_API_URL=$INTERNAL_API_URL \
    NEXT_OUTPUT=standalone \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
CMD ["node", "server.js"]
