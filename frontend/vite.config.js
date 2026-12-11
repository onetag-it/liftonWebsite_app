import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/liftonWebsite_app/' : '/',
  plugins: [react(), tailwindcss()],

  optimizeDeps: {
    include: ['swiper', 'swiper/react'],
  },

  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: [
      'coliseum-uranium-oat.ngrok-free.dev',
    ],
  },
}))