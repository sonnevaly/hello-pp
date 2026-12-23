import { inject, pageview } from '@vercel/analytics'

// Counts page visits with Vercel Web Analytics: no cookies, no names. The free plan counts
// pages but not custom events, so the page name also says how the visit started and in which
// language: /scan/wat-phnom/km (from a QR code) or /landmark/wat-phnom/en (any other way).
export default defineNuxtPlugin(() => {
  if (import.meta.dev) return
  const router = useRouter()
  const { lang } = useLanguage()

  function count(path: string, scanned = false) {
    const page = path.replace(/\/+$/, '') || '/home'
    if (page === '/qr') return // Only the team uses this page.
    pageview({ path: `${scanned ? page.replace(/^(\/landmark)?/, '/scan') : page}/${lang.value}` })
  }

  // Runs after app.vue has restored the visitor's language.
  onNuxtReady(() => {
    inject({ disableAutoTrack: true })
    const { path, query, hash } = router.currentRoute.value
    const scanned = query.from === 'sign'
    count(path, scanned)
    // Remove the tag, so reloading or copying the address is not counted as another scan.
    if (scanned) window.history.replaceState(window.history.state, '', path + hash)

    router.afterEach((to, from, failure) => {
      if (!failure && to.path !== from.path) count(to.path)
    })
  })
})
