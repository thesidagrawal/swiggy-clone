import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Swiggy's APIs don't send CORS headers and reject requests without a browser
// User-Agent, so the browser can't call them directly. Proxy them through the
// Vite server instead: /swiggy/* -> https://www.swiggy.com/*
const swiggyProxy = {
  '/swiggy': {
    target: 'https://www.swiggy.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/swiggy/, ''),
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: swiggyProxy },
  preview: { proxy: swiggyProxy },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.js',
  },
});
