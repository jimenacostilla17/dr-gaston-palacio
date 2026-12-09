import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/' sirve para publicar en la raíz de un dominio propio
// (ej. https://www.dominio.com/). Si se publica en una subcarpeta,
// cambiar a '/subcarpeta/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/pruebas/configuracion.js',
    css: false,
  },
});
