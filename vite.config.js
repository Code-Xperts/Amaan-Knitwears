import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { seoPlugin } from './seo.config.js';

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  server: {
    // Forward form submissions to the local API server (npm run dev:server)
    proxy: { '/api': 'http://localhost:8787' },
  },
  build: {
    target: 'es2020',
  },
});
