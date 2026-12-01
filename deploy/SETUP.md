# Automatic deployment (GitHub Actions → Hostinger)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and uploads `dist/` to Hostinger's `public_html` folder over **SSH** (or FTP if SSH isn't set up). You can also deploy by hand from **Actions → Deploy → Run workflow**.

Until the secrets below are added, the workflow only builds and shows a warning. It does not fail.

The website is fully static (HTML, CSS, JavaScript and images), so it runs on any Hostinger plan, including **WordPress Starter**. No Node.js, PHP or database is needed.

## 1. Prepare Hostinger (once)

1. **hPanel → Websites → amaanknitwears.com → Dashboard.**
2. **Remove WordPress from this domain** if it is installed (hPanel → WordPress → Overview → ⋮ → Uninstall), or delete its files from `public_html` in the **File Manager**. Otherwise the old WordPress files stay on the server next to the new site.
3. **Turn on SSL:** hPanel → Security → SSL → install the free certificate. The site redirects all visitors to HTTPS.## 2. SSH key (recommended)

You need an SSH key pair. It has a **public** half (`ssh-rsa AAAA… github-actions-amaanknitwears`) and a **private** half (starts with `-----BEGIN … PRIVATE KEY-----`).

1. **Public key → Hostinger:** hPanel → **Advanced → SSH Access** → enable SSH → **SSH keys → Add SSH key** → paste the public key (it must start with `ssh-rsa`).
2. On the same page, note the **IP**, **Port** (usually `65002`) and **Username** (`u123456789`).
3. **Private key → GitHub** (repo → Settings → Secrets and variables → Actions → **New repository secret**):

| Secret | Value |
|---|---|
| `SSH_HOST` | IP from hPanel SSH Access |
| `SSH_USER` | Username from hPanel, e.g. `u123456789` |
| `SSH_PORT` | `65002` (only needed if different) |
| `SSH_PRIVATE_KEY` | The **whole private key** file, including the BEGIN/END lines |

Never paste the private key anywhere except that GitHub secret.

Optional **Variables** tab: `SITE_URL` = `https://amaanknitwears.com` (the workflow checks the site loads after uploading), and `DEPLOY_PATH` if the domain is not the account's main one (e.g. `domains/amaanknitwears.com/public_html`; the default is `public_html`).

## 3. FTP instead (only if you don't use SSH)

hPanel → **Files → FTP Accounts**. Add the secrets `FTP_SERVER` (FTP host/IP), `FTP_USERNAME` and `FTP_PASSWORD`. Optional variable `FTP_SERVER_DIR` (default `public_html/`). If `SSH_HOST` is set, SSH is used and these are ignored.



## 4. Deploy

Push to `main`, or run the workflow from the Actions tab. Follow progress under **Actions → Deploy**. Only changed files are sent after the first upload.
