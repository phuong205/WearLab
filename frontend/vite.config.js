// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Trong Docker, proxy phải trỏ tới service 'backend', còn local dev thì localhost
const proxyTarget = process.env.VITE_API_PROXY_TARGET || 'http://localhost:5000';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    host: true,
    proxy: {
      '/api': {
        target: proxyTarget,
        changeOrigin: true, 
        secure: false,
      },
    },
  },
});
