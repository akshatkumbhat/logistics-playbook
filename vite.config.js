import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// On GitHub Pages the app is served from /logistics-playbook/, so the
// production build needs that base path. Dev keeps serving from root.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/logistics-playbook/" : "/",
  plugins: [react(), tailwindcss()],
}))
