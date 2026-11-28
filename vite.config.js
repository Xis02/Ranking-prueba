import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8085,
    open: '/ranking.html',
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: 'ranking.html',
    },
  },
});
