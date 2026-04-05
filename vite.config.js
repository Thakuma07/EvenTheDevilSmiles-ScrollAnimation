import { defineConfig } from 'vite';

export default defineConfig({
  // Your config here
  root: './',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
    open: true,
  },
});
