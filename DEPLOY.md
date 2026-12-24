# VPS Deployment Guide (`theeyelevelstudio.com`)

Exact production deployment reference for the EyeLevel monorepo (`frontend/` Next.js 15 + `backend/` Express/Prisma + native PostgreSQL + PM2 + Apache reverse proxy).

---

## Server Map

| Service | PM2 Name | Address / Port | Notes |
| --- | --- | --- | --- |
| **PostgreSQL** (native) | *(systemd)* | `127.0.0.1:5432` | DB: `eyelevel_web`, user: `eyelevel` |
| **Backend** (Express + Prisma) | `eyelevel-cms-api` | `127.0.0.1:4001` | API + `/health` + n8n hybrid forwarding |
| **Frontend** (Next.js 15) | `eyelevel-web` | `127.0.0.1:3002` | Public website + `/admin` |
| **Apache Vhost** | *(systemd)* | `:80` / `:443` | `/etc/apache2/sites-available/theeyelevelstudio.com.conf` |
| **Repo Path** | — | `/var/www/html/modern-eyelevel` | — |

> **Do NOT touch or restart** unrelated apps on this VPS:
> - PM2: `akmal-api`, `whatsapp-bot`, `eyelevel-interview`, `eyelevel-api`, `eyelevel-worker`
> - Docker ports already in use: `3000`, `3001`, `3010`, `3100`, `3105`, `3106`, `4000`, `5433`, `5678`, `6379`, `8080`

---

## 1. Everyday Deploy Commands

Run on the VPS via SSH (`root@srv954392`). Start with `unset DATABASE_URL PORT` if you ever ran `source .env` in the same terminal session.

### A. Frontend-only change (UI, pages, copy)
```bash
cd /var/www/html/modern-eyelevel && git pull && cd frontend && npm run build && pm2 restart eyelevel-web --update-env
```

### B. Backend-only change (routes, logic — no schema or package changes)
```bash
cd /var/www/html/modern-eyelevel && git pull && cd backend && npm run build && pm2 restart eyelevel-cms-api --update-env
```

### C. Full deploy (when `package.json`, `package-lock.json`, or `prisma/schema.prisma` changed)
```bash
unset DATABASE_URL PORT
cd /var/www/html/modern-eyelevel
git pull

# --- Backend ---
cd backend
npm ci
npx prisma generate
npx prisma db push
npm run build
pm2 restart eyelevel-cms-api --update-env

# --- Frontend ---
cd ../frontend
npm ci
npm run build
pm2 restart eyelevel-web --update-env

pm2 save
```

> **Note:** If you ever get a migration drift error with `prisma migrate deploy`, use `npx prisma db push` (or run the specific additive SQL file with `npx prisma db execute --file <path> --schema prisma/schema.prisma`). **Never** run `prisma migrate reset` on production.

### D. Re-seed blog data (only when needed)
The seed script upserts posts, categories, authors, and admin safely without duplicating rows:
```bash
cd /var/www/html/modern-eyelevel/backend
SEED_IMAGE_BASE_URL="https://theeyelevelstudio.com/images" npm run db:seed
```
*(When S3/CDN is configured later, remove `SEED_IMAGE_BASE_URL` so it reads `S3_PUBLIC_BASE_URL` from `backend/.env`.)*

---

## 2. Optional One-Command Script (`deploy.sh`)

To save typing on future deploys, create `/var/www/html/modern-eyelevel/deploy.sh` **on the VPS** (outside git tracking, or add to `.gitignore` if kept locally):

```bash
#!/usr/bin/env bash
set -euo pipefail

unset DATABASE_URL PORT
ROOT="/var/www/html/modern-eyelevel"
MODE="${1:-full}" # full | fe | be

cd "$ROOT"
git pull

if [[ "$MODE" == "full" || "$MODE" == "be" ]]; then
  cd "$ROOT/backend"
  [[ "$MODE" == "full" ]] && npm ci
  npx prisma generate
  [[ "$MODE" == "full" ]] && npx prisma db push
  npm run build
  pm2 restart eyelevel-cms-api --update-env
fi

if [[ "$MODE" == "full" || "$MODE" == "fe" ]]; then
  cd "$ROOT/frontend"
  [[ "$MODE" == "full" ]] && npm ci
  npm run build
  pm2 restart eyelevel-web --update-env
fi

pm2 save
curl -fsS http://127.0.0.1:4001/health && echo ""
curl -fsS -o /dev/null -w "frontend => %{http_code}\n" http://127.0.0.1:3002
```

Usage:
```bash
chmod +x /var/www/html/modern-eyelevel/deploy.sh
./deploy.sh        # full deploy
./deploy.sh fe     # frontend-only
./deploy.sh be     # backend-only
```

---

## 3. Environment Files (Placeholders Only)

Never commit `.env` or `.env.local`, and never paste live secrets into chat.

### `backend/.env`
```env
PORT=4001
NODE_ENV=production
DATABASE_URL="postgresql://eyelevel:<DB_PASSWORD>@127.0.0.1:5432/eyelevel_web?schema=public"

ADMIN_EMAIL="admin@theeyelevelstudio.com"
ADMIN_PASSWORD="<STRONG_ADMIN_PASSWORD>"
ADMIN_NAME="Eyelevel Admin"
JWT_SECRET="<64-char hex secret>"

FRONTEND_URL="https://theeyelevelstudio.com"
REVALIDATION_SECRET="<shared-revalidation-secret>"
INTERNAL_API_SECRET="<shared-internal-secret>"

# Public blog media S3 (optional while serving from /images via Apache)
S3_ENDPOINT="https://s3.ap-south-1.amazonaws.com"
S3_REGION="ap-south-1"
S3_BUCKET=""
S3_ACCESS_KEY_ID=""
S3_SECRET_ACCESS_KEY=""
S3_PUBLIC_BASE_URL=""
S3_FORCE_PATH_STYLE="false"

# Private applicant resume storage (use s3 in production before enabling careers)
RESUME_STORAGE_DRIVER="local"
S3_RESUMES_BUCKET=""
RECRUITMENT_ADMIN_EMAILS=""

# Hybrid n8n webhooks (server-side only; blank = saved to DB as SKIPPED)
N8N_BOOKING_WEBHOOK_URL="https://automate.eyelevelstudio.in/webhook/30b0da17-4779-4557-878a-4ef85082c28c"
N8N_CONTACT_WEBHOOK_URL="https://automate.eyelevelstudio.in/webhook/contact-form"
N8N_SERVICE_LEAD_WEBHOOK_URL="<your-service-lead-webhook-url>"
N8N_SERVICE_LEAD_WEBHOOK_SECRET="<optional>"
N8N_CHAT_LEAD_WEBHOOK_URL=""
N8N_CHAT_LEAD_WEBHOOK_SECRET=""
N8N_JOB_APPLY_WEBHOOK_URL="https://automate.eyelevelstudio.in/webhook/job-apply"
N8N_WEBHOOK_TIMEOUT_MS=10000
```

### `frontend/.env.local`
> `NEXT_PUBLIC_*` values are baked into the browser bundle at **build time** — always run `npm run build` + `pm2 restart eyelevel-web --update-env` after changing them.
> Note: `.env.local` overrides `.env.production` in Next.js.

```env
NEXT_PUBLIC_API_URL="https://theeyelevelstudio.com/api"
INTERNAL_API_URL="http://127.0.0.1:4001/api"
BACKEND_API_URL="http://127.0.0.1:4001/api"
INTERNAL_API_SECRET="<exact-same-as-backend>"
REVALIDATION_SECRET="<exact-same-as-backend>"
RECRUITMENT_ENABLED="false"

# Growth Monster AI chat (set before npm run build)
NEXT_PUBLIC_GROWTH_MONSTER_ENABLED="false"
CHAT_MODEL="claude-haiku-5-5"
CHAT_MOCK="0"
ANTHROPIC_API_KEY=""
DATA_DIR="/var/lib/eyelevel-chatbot"
```

---

## 4. Apache Vhost Reference

File: `/etc/apache2/sites-available/theeyelevelstudio.com.conf`

Required modules (already enabled on VPS):
```bash
sudo a2enmod proxy proxy_http proxy_wstunnel headers rewrite
```

> **Route order matters:** `/api/chat`, `/api/leads`, `/api/revalidate`, `/api/`, `/health`, and `/images !` must all appear **before** `ProxyPass /`.

```apache
<VirtualHost *:80>
    ServerName theeyelevelstudio.com
    ServerAlias www.theeyelevelstudio.com
    Redirect permanent / https://theeyelevelstudio.com/
</VirtualHost>

<IfModule mod_ssl.c>
<VirtualHost *:443>
    ServerName theeyelevelstudio.com
    ServerAlias www.theeyelevelstudio.com

    ErrorLog ${APACHE_LOG_DIR}/error.log
    CustomLog ${APACHE_LOG_DIR}/access.log combined

    ProxyRequests Off
    ProxyPreserveHost On
    RequestHeader set X-Forwarded-Proto "https"
    RequestHeader set X-Real-IP "%{REMOTE_ADDR}s"

    RewriteEngine On
    RewriteCond %{HTTP:Upgrade} websocket [NC]
    RewriteCond %{HTTP:Connection} upgrade [NC]
    RewriteRule ^/?(.*) "ws://127.0.0.1:3002/$1" [P,L]

    ProxyPass /api/chat http://127.0.0.1:3002/api/chat
    ProxyPassReverse /api/chat http://127.0.0.1:3002/api/chat

    ProxyPass /api/leads http://127.0.0.1:3002/api/leads
    ProxyPassReverse /api/leads http://127.0.0.1:3002/api/leads

    ProxyPass /api/revalidate http://127.0.0.1:3002/api/revalidate
    ProxyPassReverse /api/revalidate http://127.0.0.1:3002/api/revalidate

    ProxyPass /api/ http://127.0.0.1:4001/api/
    ProxyPassReverse /api/ http://127.0.0.1:4001/api/

    ProxyPass /health http://127.0.0.1:4001/health
    ProxyPassReverse /health http://127.0.0.1:4001/health

    # Local blog/author images (remove once moved to S3/CDN)
    ProxyPass /images !
    Alias /images /var/www/html/modern-eyelevel/frontend/src/assets/content
    <Directory /var/www/html/modern-eyelevel/frontend/src/assets/content>
        Options -Indexes
        Require all granted
    </Directory>

    ProxyPass / http://127.0.0.1:3002/
    ProxyPassReverse / http://127.0.0.1:3002/

    Include /etc/letsencrypt/options-ssl-apache.conf
    SSLCertificateFile /etc/letsencrypt/live/theeyelevelstudio.com/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/theeyelevelstudio.com/privkey.pem
</VirtualHost>
</IfModule>
```

Always validate before reloading:
```bash
sudo apache2ctl configtest && sudo systemctl reload apache2
```

---

## 5. Post-Deploy Verification

```bash
curl -s https://theeyelevelstudio.com/health; echo ""
curl -s -o /dev/null -w "/ => %{http_code}\n" https://theeyelevelstudio.com/
curl -s -o /dev/null -w "/blog => %{http_code}\n" https://theeyelevelstudio.com/blog
curl -s -o /dev/null -w "/images/blog/blog1.webp => %{http_code}\n" https://theeyelevelstudio.com/images/blog/blog1.webp
curl -s -o /dev/null -w "/admin/login => %{http_code}\n" https://theeyelevelstudio.com/admin/login
curl -s -o /dev/null -w "/api/auth/me => %{http_code}\n" https://theeyelevelstudio.com/api/auth/me
curl -s -o /dev/null -w "/3-websites-free => %{http_code}\n" https://theeyelevelstudio.com/3-websites-free
curl -s -o /dev/null -w "/free-wedding-film => %{http_code}\n" https://theeyelevelstudio.com/free-wedding-film
pm2 status
```

Expected status codes:
- `/health` → `{"ok":true,"service":"eyelevel-blog-backend"}`
- `/`, `/blog`, `/images/blog/blog1.webp`, `/admin/login` → `200`
- `/api/auth/me` → `401` (proves Apache routes `/api/` to Express)
- `/3-websites-free`, `/free-wedding-film` → `404` (disabled campaigns)

Check logs if anything misbehaves:
```bash
pm2 logs eyelevel-cms-api --lines 30 --nostream
pm2 logs eyelevel-web --lines 30 --nostream
```

---

## 6. Troubleshooting

| Symptom | Cause & Fix |
| --- | --- |
| `Error: P1000: Authentication failed` on `prisma db push` | Stale `DATABASE_URL` exported in shell (from `source .env`). Run `unset DATABASE_URL` and retry. Confirm `grep -c '^DATABASE_URL=' backend/.env` is `1`. |
| **`Failed to fetch`** on `/admin/login` | `NEXT_PUBLIC_API_URL` in `frontend/.env.local` was missing or pointed to `localhost:4000` during `npm run build`. Set `NEXT_PUBLIC_API_URL="https://theeyelevelstudio.com/api"`, then run `cd frontend && npm run build && pm2 restart eyelevel-web --update-env`. |
| `/images/...` returns **`404`** | `ProxyPass /images !` is placed **after** `ProxyPass /` in Apache. Move it above `ProxyPass /` and reload Apache. |
| `/images/...` returns **`403`** | Missing read permission on assets folder. Run `chmod -R a+rX /var/www/html/modern-eyelevel/frontend/src/assets/content`. |
| `/blog` shows stale/empty list right after seeding | Cached ISR response. Run `pm2 restart eyelevel-web` and hard-refresh (`Ctrl+Shift+R`). |
| Moving blog images to S3 later | Upload `frontend/src/assets/content/blog/*.webp` → `s3://<bucket>/blog/` and `people/{akmal,charles,janani,mohan}.webp` → `s3://<bucket>/people/`, set `S3_PUBLIC_BASE_URL` in `backend/.env`, and run `npm run db:seed` in `backend/`. |
