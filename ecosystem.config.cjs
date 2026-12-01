// PM2 process file used by the GitHub Actions deploy (see deploy/SETUP.md).
// Secrets (SMTP etc.) live in .env next to this file on the server, never here.
module.exports = {
  apps: [
    {
      name: 'amaan-knitwears',
      script: 'server/index.js',
      cwd: __dirname,
      env: { NODE_ENV: 'production' },
      max_memory_restart: '300M',
      time: true,
    },
  ],
};
