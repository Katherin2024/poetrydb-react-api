import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/poetrydb-react-api/', // 👈 muy importante para GitHub Pages
})
