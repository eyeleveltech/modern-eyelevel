# VPS Deployment Guide (`theeyelevelstudio.com`)

Exact production deployment reference for the EyeLevel monorepo (`frontend/` Next.js 15 + `backend/` Express/Prisma + native PostgreSQL + PM2 + Apache reverse proxy).

> **Automatic deploys with Docker:** see [deploy/README.md](deploy/README.md). Once they are switched on, a push to `main` replaces sections 1A to 1C and 2 below, and the website and backend no longer run in PM2.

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

Run on the VPS via SSH (`<user>@<server>`). Start with `unset DATABASE_URL PORT NODE_ENV` if you ever ran `source .env` in the same terminal session.

### A. Frontend-only change (UI, pages, copy)
```bash
(
set -e
unset DATABASE_URL PORT NODE_ENV
cd /var/www/html/modern-eyelevel
git pull --ff-only
cd /var/www/html/modern-eyelevel/frontend
pm2 stop eyelevel-web
rm -rf /var/www/html/eyelevel-next-old
mv .next /var/www/html/eyelevel-next-old
if npm run build; then
  echo "BUILD OK"
else
  rm -rf .next
  mv /var/www/html/eyelevel-next-old .next
  echo "BUILD FAILED, old version put back"
fi
pm2 restart eyelevel-web --update-env
)
```
The website is offline for a few minutes while it builds. If the build fails, the old version is put back.

> **Never build while the website is running.** The running version saves its own old pages over the new ones, and a restart doesn't clear them. On 29 December 2026 this left 16 pages showing "Application error" until a clean build.

### B. Backend-only change (routes, logic — no schema or package changes)
```bash
cd /var/www/html/modern-eyelevel && git pull && cd backend && npm run build && pm2 restart eyelevel-cms-api --update-env
```

### C. Full deploy (when `package.json`, `package-lock.json`, or `prisma/schema.prisma` changed)
```bash
(        # keep the brackets: they stop at the first error without closing your SSH session
set -e
unset DATABASE_URL PORT NODE_ENV

# --- Back up the live database first ---
mkdir -p /var/backups/eyelevel && chmod 700 /var/backups/eyelevel
sudo -u postgres pg_dump -Fc eyelevel_web > "/var/backups/eyelevel/$(date +%F-%H%M).dump"

cd /var/www/html/modern-eyelevel
git pull

# --- Backend ---
cd backend
npm ci
npx prisma generate
npx prisma migrate deploy
npm run build
pm2 restart eyelevel-cms-api --update-env

# --- Frontend ---
pm2 stop eyelevel-web
cd ../frontend
npm ci        # skip this line if frontend/package-lock.json didn't change
rm -rf /var/www/html/eyelevel-next-old
mv .next /var/www/html/eyelevel-next-old
if npm run build; then
  echo "BUILD OK"
else
  rm -rf .next
  mv /var/www/html/eyelevel-next-old .next
  echo "BUILD FAILED, old version put back"
fi
pm2 restart eyelevel-web --update-env

pm2 save
)
```
If `npm ci` fails, the website stays offline until it works: fix the error, then run the frontend part again.

> **Use `prisma migrate deploy` on production.** It only runs the migration files in `backend/prisma/migrations`. `prisma db push` changes the tables directly, keeps no record, and can remove columns and their data. **Never** run `prisma migrate reset` on production.

#### Do once, before the next schema change: tables made with `db push`
If the live tables were made with `db push`, Prisma has no record of the migrations and `migrate deploy` stops with error `P3005`. Back up first, then check that the live tables match the code that is on the server now:
```bash
cd /var/www/html/modern-eyelevel/backend
npx prisma migrate diff --from-schema-datasource prisma/schema.prisma --to-schema-datamodel prisma/schema.prisma --exit-code
```
Only if it says `No difference detected.`, record the existing migrations as done. This doesn't change any tables:
```bash
for m in prisma/migrations/*/; do npx prisma migrate resolve --applied "$(basename "$m")"; done
npx prisma migrate deploy   # should say there is nothing left to apply
```
If it lists differences, stop and work out which migrations are missing before going on.

#### Restore a backup (only if a deploy damaged the data)
This puts the database back to the moment of the backup, so anything received since then is lost:
```bash
pm2 stop eyelevel-cms-api
sudo -u postgres pg_restore --clean --if-exists --single-transaction -d eyelevel_web < /var/backups/eyelevel/<file>.dump
pm2 start eyelevel-cms-api
```

### D. Re-seed blog data (first setup only)
> **Warning: this overwrites live content.** It doesn't create duplicates, but it does:
> - replace the original 36 posts with the versions in `frontend/src/data/blogs.ts`, so any edits made to them in `/admin` are lost, and publish them again if they were unpublished
> - reset the admin password to `ADMIN_PASSWORD` in `backend/.env`
>
> Posts that were created in `/admin` with a new address (slug) are not touched. Back up the database first (see C).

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

unset DATABASE_URL PORT NODE_ENV
ROOT="/var/www/html/modern-eyelevel"
MODE="${1:-full}" # full | fe | be

if [[ "$MODE" == "full" ]]; then
  mkdir -p /var/backups/eyelevel && chmod 700 /var/backups/eyelevel
  sudo -u postgres pg_dump -Fc eyelevel_web > "/var/backups/eyelevel/$(date +%F-%H%M).dump"
fi

cd "$ROOT"
git pull

if [[ "$MODE" == "full" || "$MODE" == "be" ]]; then
  cd "$ROOT/backend"
  [[ "$MODE" == "full" ]] && npm ci
  npx prisma generate
  [[ "$MODE" == "full" ]] && npx prisma migrate deploy
  npm run build
  pm2 restart eyelevel-cms-api --update-env
fi

if [[ "$MODE" == "full" || "$MODE" == "fe" ]]; then
  cd "$ROOT/frontend"
  pm2 stop eyelevel-web            # never build while it runs, see 1A
  if [[ "$MODE" == "full" ]]; then npm ci; fi
  OLD="/var/www/html/eyelevel-next-old"
  rm -rf "$OLD"
  mv .next "$OLD"
  if ! npm run build; then
    rm -rf .next
    mv "$OLD" .next
    echo "BUILD FAILED, old version put back"
  fi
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

Never commit `.env` or `.env.local`, and never paste live secrets into chat. This repository is public, so keep real webhook addresses, login emails and server names out of this file too.

### `backend/.env`
```env
PORT=4001
NODE_ENV=production
DATABASE_URL="postgresql://eyelevel:<DB_PASSWORD>@127.0.0.1:5432/eyelevel_web?schema=public"

ADMIN_EMAIL="<admin-email>"
ADMIN_PASSWORD="<STRONG_ADMIN_PASSWORD>"
ADMIN_NAME="Eyelevel Admin"
JWT_SECRET="<64-char hex secret>"

FRONTEND_URL="https://theeyelevelstudio.com"
REVALIDATION_SECRET="<shared-revalidation-secret>"
INTERNAL_API_SECRET="<shared-internal-secret>"
TIRUPPUR_SYNC_KEY="<key-for-the-n8n-tiruppur-workflow>"
TIRUPPUR_TEAM_URL="https://tiruppur-visit.vercel.app/api/book"

# Public blog media S3 (optional while serving from /images via Apache)
S3_ENDPOINT="https://s3.ap-south-1.amazonaws.com"
S3_REGION="ap-south-1"
S3_BUCKET=""
S3_ACCESS_KEY_ID=""
S3_SECRET_ACCESS_KEY=""
S3_PUBLIC_BASE_URL=""
S3_FORCE_PATH_STYLE="false"

# Private applicant resume storage. "local" is refused when NODE_ENV=production.
# Needed before RECRUITMENT_ENABLED="true" (see "Turn on jobs from the admin panel").
RESUME_STORAGE_DRIVER="s3"
S3_RESUMES_BUCKET=""
RECRUITMENT_ADMIN_EMAILS=""

# Hybrid n8n webhooks (server-side only; blank = saved to DB as SKIPPED)
N8N_BOOKING_WEBHOOK_URL="<your-booking-webhook-url>"
N8N_BUSY_WEBHOOK_URL="<your-busy-times-webhook-url>"   # greys out taken times; blank = only saved bookings count
N8N_CONTACT_WEBHOOK_URL="<your-contact-webhook-url>"
N8N_SERVICE_LEAD_WEBHOOK_URL="<your-service-lead-webhook-url>"
N8N_SERVICE_LEAD_WEBHOOK_SECRET="<optional>"
N8N_CHAT_LEAD_WEBHOOK_URL=""
N8N_CHAT_LEAD_WEBHOOK_SECRET=""
N8N_JOB_APPLY_WEBHOOK_URL="<your-job-apply-webhook-url>"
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

# Free tools service (set before npm run build, see 4A)
TOOLS_URL="http://127.0.0.1:4390"
```

### Turn on jobs from the admin panel
Until this is done, `/careers` shows the job written in `frontend/src/data/careers.ts` and ignores **Admin > Jobs**.

1. Make a **private** S3 bucket for CVs (never the blog image bucket). In `backend/.env` set `RESUME_STORAGE_DRIVER="s3"`, `S3_RESUMES_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY`. Without them, any application with a CV is refused.
2. Keep `N8N_JOB_APPLY_WEBHOOK_URL` set, so applications still reach the existing workflow as well as **Admin > Applications**.
3. Copy the current job into the database, so it does not disappear from the website. Safe to run twice:
   ```bash
   cd /var/www/html/modern-eyelevel/backend && npx tsx prisma/import-jobs.ts
   ```
4. In `frontend/.env.local` set `RECRUITMENT_ENABLED="true"`.
5. Restart both: `pm2 restart eyelevel-cms-api eyelevel-web --update-env`. Careers can take a minute to change.
6. Check `/careers`, then send one test application with a CV and find it in **Admin > Applications**.

To go back, set `RECRUITMENT_ENABLED="false"` and restart `eyelevel-web`.

---

## 4. Apache Vhost Reference

File: `/etc/apache2/sites-available/theeyelevelstudio.com.conf`

Required modules (already enabled on VPS):
```bash
sudo a2enmod proxy proxy_http proxy_wstunnel headers rewrite
```

> **Route order matters:** `/api/chat`, `/api/leads`, `/api/revalidate`, `/api/`, `/health`, `/tools`, and `/images !` must all appear **before** `ProxyPass /`.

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

    # Send www to the main address. Forms and bookings sent from www are blocked.
    RewriteCond %{HTTP_HOST} ^www\. [NC]
    RewriteRule ^ https://theeyelevelstudio.com%{REQUEST_URI} [R=301,L]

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

    # Free tools (a separate small server, see 4A)
    ProxyPass /tools http://127.0.0.1:4390/tools
    ProxyPassReverse /tools http://127.0.0.1:4390/tools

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

### 4A. Free tools (`/tools`)
The tools are not in this repository. They run as their own service, `eyelevel-tools`, on `127.0.0.1:4390` (another program on this server already uses 4310). Put them live **before** deploying a website version that links to `/tools`, or those links show "not found".

From your computer:
```bash
scp eyelevel-free-tools-upload.zip <user>@<server>:/tmp/
```
On the server:
```bash
/usr/bin/env -i PATH=/usr/local/bin:/usr/bin:/bin node -v   # must print v22 or newer
sudo unzip -o /tmp/eyelevel-free-tools-upload.zip -d /var/www/html    # creates /var/www/html/eyelevel-tools
sudo chmod -R a+rX /var/www/html/eyelevel-tools
sudo cp /var/www/html/eyelevel-tools/_server/eyelevel-tools.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now eyelevel-tools
curl -I http://127.0.0.1:4390/tools/                         # must say 200
```
If the first line finds no Node, it was installed only for your user (for example with nvm). Install Node 22 for the whole server first, because the service can't use yours.

The website passes `/tools` on to this service itself, so Apache needs no change. The two `/tools` lines in section 4 are optional: they skip that extra step. `frontend/.env.local` must have `TOOLS_URL=http://127.0.0.1:4390` before `npm run build`; without it the website looks on 4310.

If `/tools` shows a server error, the service isn't running: check `sudo systemctl status eyelevel-tools`. If it shows "not found", the website version is older than this change. For later updates, unzip again, repeat the `chmod` line and run `sudo systemctl restart eyelevel-tools`.

If a checker says "That address isn’t a public website" for our own site, `/etc/hosts` on the server points our domain to a local address.

---

## 5. Post-Deploy Verification

```bash
curl -s https://theeyelevelstudio.com/health; echo ""
curl -s -o /dev/null -w "/ => %{http_code}\n" https://theeyelevelstudio.com/
curl -s -o /dev/null -w "www => %{http_code} %{redirect_url}\n" https://www.theeyelevelstudio.com/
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
- `www` → `301 https://theeyelevelstudio.com/`
- `/api/auth/me` → `401` (proves Apache routes `/api/` to Express)
- `/3-websites-free`, `/free-wedding-film` → `404` (disabled campaigns)

Then send one test enquiry from the Contact page and one from a service page, and check that both appear in `/admin/leads`.

To check the chat's knowledge, add an entry in `/admin/chat-knowledge`, wait a minute, then ask the website chat about it. Delete the entry afterwards.

Check logs if anything misbehaves:
```bash
pm2 logs eyelevel-cms-api --lines 30 --nostream
pm2 logs eyelevel-web --lines 30 --nostream
```

---

## 6. Troubleshooting

| Symptom | Cause & Fix |
| --- | --- |
| `Error: P1000: Authentication failed` on `prisma migrate deploy` | Stale `DATABASE_URL` exported in shell (from `source .env`). Run `unset DATABASE_URL` and retry. Confirm `grep -c '^DATABASE_URL=' backend/.env` is `1`. |
| **`Failed to fetch`** on `/admin/login` | `NEXT_PUBLIC_API_URL` in `frontend/.env.local` was missing or pointed to `localhost:4000` during `npm run build`. Set `NEXT_PUBLIC_API_URL="https://theeyelevelstudio.com/api"`, then build again with the steps in 1A. |
| The chat doesn't use entries from `/admin/chat-knowledge` | Run `pm2 logs eyelevel-web --lines 30 --nostream` and look for `Could not load the chat knowledge`. `401` means `INTERNAL_API_SECRET` differs between `backend/.env` and `frontend/.env.local`. No message at all usually means it is missing from `frontend/.env.local`. Fix it, then restart both apps with `--update-env`. |
| Some pages show **"Application error"** after a deploy | The website was built while it was still running, so old pages were saved over the new ones. Build again with the steps in 1A. |
| `/images/...` returns **`404`** | `ProxyPass /images !` is placed **after** `ProxyPass /` in Apache. Move it above `ProxyPass /` and reload Apache. |
| `/images/...` returns **`403`** | Missing read permission on assets folder. Run `chmod -R a+rX /var/www/html/modern-eyelevel/frontend/src/assets/content`. |
| `/blog` shows stale/empty list right after seeding | Cached ISR response. Run `pm2 restart eyelevel-web` and hard-refresh (`Ctrl+Shift+R`). |
| Moving blog images to S3 later | Upload `frontend/src/assets/content/blog/*.webp` → `s3://<bucket>/blog/` and `people/{akmal,charles,janani,mohan}.webp` → `s3://<bucket>/people/`, set `S3_PUBLIC_BASE_URL` in `backend/.env`, and run `npm run db:seed` in `backend/`. Read the warning in 1D first: seeding overwrites edited posts and the admin password. |
