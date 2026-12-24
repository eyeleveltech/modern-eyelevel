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

## Growth Monster

The public website renders the chat panel and serves its same-origin `/api/chat` endpoint from `frontend/`. The bot searches the approved Markdown in `frontend/content/growth-monster/`.

Copy `frontend/.env.example` to `frontend/.env.local` and set `NEXT_PUBLIC_GROWTH_MONSTER_ENABLED=true`. For local testing, set `CHAT_MOCK=1` and run the frontend as shown above. For Claude replies, set `CHAT_MOCK=0` and add `ANTHROPIC_API_KEY`. The configured model is `claude-haiku-5-5`.

For production, set the public enable flag before building, and configure the server-side API key and a private, persistent `DATA_DIR`. The chat backend keeps conversation sessions in memory, so route requests consistently to the same process. Configure any public reverse proxy to preserve the website Host and set `X-Real-IP` to the visitor's address. Update the website's privacy disclosure before enabling live chat.
