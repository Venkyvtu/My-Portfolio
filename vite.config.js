import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/My-Portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D vendor chunk is lazy-loaded and 177 KB gzipped; keep its raw-size warning from obscuring meaningful regressions.
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('/three/')) return 'three'
          if (id.includes('/@react-three/')) return 'react-three'
          if (id.includes('/framer-motion/') || id.includes('/motion-dom/') || id.includes('/motion-utils/')) return 'motion'
          if (id.includes('/gsap/')) return 'gsap'
        },
      },
    },
  },
})
