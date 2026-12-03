/**
 * vite.config.js
 * Configuración de Vite (herramienta de construcción del front-end).
 *  - Activa el plugin de React (JSX y recarga rápida).
 *  - Crea un "proxy" para que las peticiones a /api se envíen al
 *    servicio web de autenticación (Node.js + Express) en el puerto 3000.
 *    Así se evitan problemas de CORS durante el desarrollo.
 *  - Configura Vitest para las pruebas de los componentes.
 */
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './pruebas/configuracion.js',
    include: ['pruebas/**/*.test.jsx'],
  },
})
