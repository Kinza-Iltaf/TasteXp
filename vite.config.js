import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/TasteXp/',   // 👈 replace <your-repo-name> with the actual GitHub repo name
})
