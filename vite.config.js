import process from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.GH_PAGES ? '/D2/' : '/',
  plugins: [react(), tailwindcss()],
})
