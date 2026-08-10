import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  optimizeDeps: {
    include: ['swiper', 'swiper/react'],
  },
<<<<<<< Updated upstream

  server: {
    allowedHosts: [
      'aluminum-ambush-aerosol.ngrok-free.dev'
    ]
  }
=======
  server: {
    allowedHosts: [
      'aluminum-ambush-aerosol.ngrok-free.dev',
    ],
  },
>>>>>>> Stashed changes
})