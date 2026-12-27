import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, so the build works under /<repo-name>/ on GitHub Pages.
  base: './',
  plugins: [react()],
})
