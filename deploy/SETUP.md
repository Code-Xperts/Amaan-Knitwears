# Automatic deployment (GitHub Actions → VPS)

Every push to `main` runs `.github/workflows/deploy.yml`, which:

1. installs dependencies, lints and builds the site on GitHub
2. copies `dist/`, `server/`, `package.json`, `package-lock.json` and `ecosystem.config.cjs` to the server over SSH
3. runs `npm ci --omit=dev` and restarts the app with PM2
4. checks `/api/health` and fails the run if the site is not answering

The server's `.env` and `node_modules` are never overwritten. You can also deploy by hand from **Actions → Deploy → Run workflow**.

Until the secrets below are added, the workflow only builds and shows a warning. It does not fail.

## 1. Prepare the server (once)

Ubuntu/Debian VPS, logged in as a sudo user:

```bash
# Node.js 22 (system-wide, so non-interactive SSH can find it), PM2, Nginx, rsync
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs nginx rsync
sudo npm install -g pm2

# A dedicated deploy user and the app folder
sudo adduser --disabled-password --gecos "" deploy
sudo mkdir -p /var/www/amaan-knitwears
sudo chown deploy:deploy /var/www/amaan-knitwears

# Start PM2 on boot for the deploy user
sudo env PATH=$PATH pm2 startup systemd -u deploy --hp /home/deploy
```

Create the secrets file on the server (copy the values from `.env.example`):

```bash
sudo -u deploy nano /var/www/amaan-knitwears/.env
# SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO
# PORT=8787
# TRUST_PROXY=1        ← required behind Nginx
sudo chmod 600 /var/www/amaan-knitwears/.env
```

Nginx and HTTPS: copy `deploy/nginx.conf` to `/etc/nginx/sites-available/amaanknitwears`, enable it, then run `sudo certbot --nginx -d amaanknitwears.com -d www.amaanknitwears.com`. Point the domain's A record at the server's IP first.

## 2. Create a deploy key

On your own computer:

```bash
ssh-keygen -t ed25519 -C "github-actions-deploy" -f amaan_deploy -N ""
```

Put the **public** key on the server:

```bash
sudo -u deploy mkdir -p /home/deploy/.ssh
sudo -u deploy tee -a /home/deploy/.ssh/authorized_keys < amaan_deploy.pub
sudo chmod 700 /home/deploy/.ssh && sudo chmod 600 /home/deploy/.ssh/authorized_keys
```

Get the server's host fingerprint (from your computer):

```bash
ssh-keyscan -H YOUR_SERVER_IP
```

## 3. Add the GitHub secrets

GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|---|---|
| `SSH_HOST` | Server IP or hostname |
| `SSH_USER` | `deploy` |
| `SSH_PRIVATE_KEY` | Full contents of the `amaan_deploy` file (private key) |
| `DEPLOY_PATH` | `/var/www/amaan-knitwears` |
| `SSH_KNOWN_HOSTS` | Output of `ssh-keyscan -H YOUR_SERVER_IP` (recommended) |
| `SSH_PORT` | Only if SSH is not on port 22 |

Optional **variables** (same page, Variables tab): `APP_PORT` if `.env` uses a port other than 8787, and `VITE_API_BASE` only if the API runs on a different domain.

Then delete the local `amaan_deploy` files, or keep them somewhere safe. Never commit them.

## 4. Deploy

Push to `main`, or run the workflow from the Actions tab. Follow progress under **Actions → Deploy**.

Useful server commands: `pm2 status`, `pm2 logs amaan-knitwears`, `pm2 restart amaan-knitwears`.
