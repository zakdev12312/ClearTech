import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // This makes paths relative and usually solves 99% of 404s locally
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    port: 3000, // or whatever port you prefer
    open: true, // automatically opens browser
  },
});
