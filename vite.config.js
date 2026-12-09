import { defineConfig } from 'vite';

// Relative asset paths make the production build work on GitHub Pages project URLs.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
