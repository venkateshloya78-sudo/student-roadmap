import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  preview: {
    host: '0.0.0.0',
    port: 5173,
    cors: true,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/download-apk': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/.well-known': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    cors: true,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/download-apk': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/.well-known': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
})
