import { SITE_URL } from './src/site.js'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  build: { manifest: true },
  plugins: [
    react(),
    {
      name: 'portfolio-origin',
      transformIndexHtml: {
        order: 'pre',
        handler: html => html.replaceAll('%PORTFOLIO_ORIGIN%', SITE_URL),
      },
    },
  ],
})
