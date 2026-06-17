import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' pour un hébergement statique (GitHub Pages, Netlify, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
