import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Mismos navegadores que soportaba Vite 5; Vite 8 parte desde Safari 16.4.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
  },
});
