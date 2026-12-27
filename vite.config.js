import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the site works at github.io/<repository>/
  base: './',
  server: { host: 'localhost', port: 5173, strictPort: true },
  // GitHub Pages serves the docs folder. three.js alone is larger than the
  // default 500 kB warning limit.
  build: { outDir: 'docs', chunkSizeWarningLimit: 900 },
});
