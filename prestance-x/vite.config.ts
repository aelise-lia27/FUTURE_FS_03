import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/FUTURE_FS_03/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
