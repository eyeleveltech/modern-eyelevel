# Docker and automatic deploys

Every push to `main` is tested, built and put live by GitHub (`.github/workflows/deploy.yml`).

1. **Test:** the backend must build, its migrations must match `schema.prisma`, and the chat tests must pass.
2. **Build:** GitHub makes one Docker image for the backend and one for the website, starts both with an empty database and opens the main pages.
3. **Deploy:** GitHub tells the server to run `deploy/deploy.sh`. It backs up the database, runs new migrations, switches to the new images and opens the main pages again. If anything fails, the old version is started again.

The website is only away for a few seconds while the images are switched. Nothing is built on the server.

| Stays the same | |
| --- | --- |
| Apache, ports 3002 and 4001, PostgreSQL | The containers use the server's own network |
| `backend/.env`, `frontend/.env.local` | Read from the same places. They are never in GitHub or in the images |
| Free tools (`eyelevel-tools`, port 4390) | Still their own service, updated by hand (DEPLOY.md, 4A) |
| Blog pictures (`/images`) | Still served by Apache from this folder, which each deploy updates |

---

## Set up once

Do these in order. The live website is not touched until step 5.

### 1. Check the server
```bash
docker compose version          # must be v2.20 or newer
docker version --format '{{.Server.Version}}'
df -h /var/lib/docker           # keep at least 10 GB free
cd /var/www/html/modern-eyelevel && git status --short && git branch --show-current
```
`git status` should list nothing except files of your own that start with `??`, and the branch must be `main`. Then bring in the deploy files. This does not change the running website:
```bash
git pull --ff-only && ls deploy/deploy.sh
```

### 2. Check the database history
```bash
cd /var/www/html/modern-eyelevel/backend && npx prisma migrate status
```
It should say the database is up to date, or list migrations that are not applied yet. If it says the tables are not managed by Prisma Migrate, first do "tables made with `db push`" in `DEPLOY.md` (1C).

### 3. Give GitHub a key that can only deploy
On the server, as root:
```bash
mkdir -p ~/.ssh && chmod 700 ~/.ssh
ssh-keygen -t ed25519 -N "" -C github-deploy -f ~/github-deploy
echo "command=\"bash /var/www/html/modern-eyelevel/deploy/deploy.sh\",restrict $(cat ~/github-deploy.pub)" >> ~/.ssh/authorized_keys
```
The `command=` part matters: this key can start a deploy and nothing else.

### 4. Tell GitHub about the server
In the repository: **Settings > Environments > New environment**, named `production`. Under *Deployment branches* allow only `main`. Add these **environment secrets**:

| Name | Value |
| --- | --- |
| `DEPLOY_TARGET` | `root@<server address>` |
| `DEPLOY_SSH_KEY` | everything printed by `cat ~/github-deploy` |
| `DEPLOY_KNOWN_HOSTS` | everything printed by `ssh-keyscan -t ed25519 <server address>` |

Then remove the key files from the server: `rm ~/github-deploy ~/github-deploy.pub`.

### 5. Switch on
**Settings > Secrets and variables > Actions > Variables > New repository variable**: `DEPLOY_ENABLED` = `true`.

Then **Actions > Test and deploy > Run workflow** on `main`. The first run stops the two PM2 programs, starts the containers on the same ports, and starts PM2 again if anything goes wrong.

### 6. Remove the old PM2 programs
Only when the website has worked from Docker for a day or so. Until this is done, a server restart would start both versions and they would fight over the ports.
```bash
pm2 delete eyelevel-web eyelevel-cms-api && pm2 save
```
Leave the other PM2 programs alone.

---

## Everyday use

Push to `main`, then watch **Actions** on GitHub. A red cross on "Test" or "Build" means the live website was not touched.

On the server, from `/var/www/html/modern-eyelevel`:
```bash
docker compose -p modern-eyelevel ps                      # is it running?
docker compose -p modern-eyelevel logs --tail 50 web      # or api
bash deploy/deploy.sh restart                             # after editing backend/.env or frontend/.env.local
bash deploy/deploy.sh rollback                            # back to the version before this one
cat /var/lib/modern-eyelevel/current                      # which version is live
tail -50 /var/lib/modern-eyelevel/deploy.log              # what the last deploys said
```
`rollback` changes the code, not the database. Database backups from the last 14 deploys are in `/var/backups/eyelevel` (restore steps: DEPLOY.md, 1C).

Scripts that used to run in `backend/`, such as the job import:
```bash
export IMAGE_TAG=$(cat /var/lib/modern-eyelevel/current)
docker compose -f docker-compose.prod.yml run --rm --no-deps api npx tsx prisma/import-jobs.ts
```

**Settings that are built in:** `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_GROWTH_MONSTER_ENABLED` and `TOOLS_URL` are set in the workflow file. Changing them in `.env.local` does nothing.

**Stop automatic deploys:** set `DEPLOY_ENABLED` to `false`. Pushes are still tested.

**If the live website is down**, a new build stops at "The live blog can be read", because the blog pages are made from the live posts. Use `restart` or `rollback` on the server first.
