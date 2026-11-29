import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths so the build works from any folder on shared hosting.
  base: './',
  plugins: [react()],
  build: {
    // The lazy 3D chunk is mostly three.js, which cannot be split further.
    chunkSizeWarningLimit: 1200,
  },
});
