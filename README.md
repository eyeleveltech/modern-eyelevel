# Eyelevel Growth Studio (`theeyelevelstudio.com`)

Monorepo containing the Next.js App Router frontend and Node.js + Express + Prisma + PostgreSQL blog backend.

## Structure

- `frontend/` — Next.js 15 App Router website (`src/`, `public/`)
- `backend/` — Express + TypeScript + Prisma REST API (`src/`, `prisma/`)
- `docker-compose.yml` — Local PostgreSQL 16 (`eyelevel_web`)

## Quick Start

1. **Start PostgreSQL:**
   ```bash
   docker compose up -d
   ```
2. **Setup & run backend (`http://localhost:4000`):**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npx prisma db push
   npm run db:seed
   npm run dev
   ```
3. **Setup & run frontend (`http://localhost:3000`):**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
