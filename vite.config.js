import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// For GitHub Pages: 
// - If deploying to username.github.io/repo-name/, set base to '/repo-name/'
// - If using custom domain, set base to '/'
// - For local development, './' works fine
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/cursor-test2/',
})
