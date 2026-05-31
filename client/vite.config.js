import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Frontend dev server port
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Redirects API calls to Express backend
        changeOrigin: true,
        secure: false,
      }
    }
  }
})