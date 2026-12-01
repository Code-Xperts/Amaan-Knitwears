# Automatic deployment (GitHub Actions → Hostinger)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and uploads `dist/` to Hostinger's `public_html` folder by FTP. Only changed files are uploaded. You can also deploy by hand from **Actions → Deploy → Run workflow**.

Until the secrets below are added, the workflow only builds and shows a warning. It does not fail.

The website is fully static (HTML, CSS, JavaScript and images), so it runs on any Hostinger plan, including **WordPress Starter**. No Node.js, PHP or database is needed.

## 1. Prepare Hostinger (once)

1. **hPanel → Websites → amaanknitwears.com → Dashboard.**
2. **Remove WordPress from this domain** if it is installed (hPanel → WordPress → Overview → ⋮ → Uninstall), or delete its files from `public_html` in the **File Manager**. Otherwise the old WordPress files stay on the server next to the new site.
3. **Turn on SSL:** hPanel → Security → SSL → install the free certificate. The site redirects all visitors to HTTPS.

## 2. Get the FTP details

hPanel → **Files → FTP Accounts**. Note:

- **FTP IP / hostname**, e.g. `ftp.amaanknitwears.com` or an IP address
- **FTP username**, e.g. `u123456789` or `u123456789.amaanknitwears.com`
- **FTP password**: use **Change FTP password** if you don't know it
- **Port**: `21`

## 3. Add the GitHub secrets

GitHub repo → **Settings → Secrets and variables → Actions**.

**Secrets** tab → **New repository secret**:

| Secret | Value |
|---|---|
| `FTP_SERVER` | FTP hostname or IP from hPanel |
| `FTP_USERNAME` | FTP username from hPanel |
| `FTP_PASSWORD` | FTP password |

**Variables** tab (optional):

| Variable | Value |
|---|---|
| `SITE_URL` | `https://amaanknitwears.com`. After uploading, the workflow checks that the site loads. |
| `FTP_SERVER_DIR` | Only if the upload lands in the wrong folder. Default is `public_html/`. Use `/` if your FTP account already opens inside `public_html`. |

## 4. Deploy

Push to `main`, or run the workflow from the Actions tab. Follow progress under **Actions → Deploy**. The first upload sends every file and takes a few minutes. Later ones only send what changed.

**Note:** the workflow keeps a small `.ftp-deploy-sync-state.json` file in `public_html` to know what changed. Don't delete it (it is blocked from public view). If you do, the next run simply uploads everything again.
