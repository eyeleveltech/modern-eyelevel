FROM node:22-bookworm-slim

# Prisma needs OpenSSL to reach the database.
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
# Dev packages stay in: prisma runs the migrations and tsx runs the scripts in prisma/.
RUN npm ci --no-audit --no-fund && npx prisma generate

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

ENV NODE_ENV=production
CMD ["node", "dist/index.js"]
