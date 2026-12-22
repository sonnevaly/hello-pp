import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Every JSON file in content/landmarks becomes a static page.
const landmarkRoutes = readdirSync(fileURLToPath(new URL('./content/landmarks', import.meta.url)))
  .filter((file) => file.endsWith('.json'))
  .map((file) => `/landmark/${file.replace(/\.json$/, '')}`)

// Address printed in the QR codes. Vercel and Netlify provide theirs at build time;
// set NUXT_PUBLIC_SITE_URL to override it (for example with a custom domain).
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl =
  process.env.NUXT_PUBLIC_SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : '') ||
  (process.env.NETLIFY ? process.env.URL : '') ||
  ''

export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  modules: ['@nuxtjs/tailwindcss'],
  css: ['@fontsource-variable/kantumruy-pro/wght.css', '@fontsource/noto-serif-display/latin-700.css'],
  runtimeConfig: { public: { siteUrl } },
  experimental: { payloadExtraction: false },
  nitro: {
    prerender: { routes: ['/', '/landmarks', '/qr', '/credits', ...landmarkRoutes], failOnError: true },
  },
  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#FFFFFF' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    },
  },
})
