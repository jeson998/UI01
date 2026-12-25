import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
      '@demo': fileURLToPath(new URL('./src/demo', import.meta.url)),
    },
  },
  server: {
    port: 5178,
    host: true,
  },
});
