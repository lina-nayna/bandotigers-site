// Analytics & advertentie-pixels
//
// De pixel-ID's komen uit environment variables. Staat er geen ID, dan doet dit
// bestand helemaal niets — de site draait gewoon door. Zo kun je dit veilig
// deployen voordat je de pixels hebt aangemaakt.
//
//   VITE_META_PIXEL_ID     Meta Events Manager -> Databronnen -> jouw pixel
//   VITE_TIKTOK_PIXEL_ID   TikTok Events Manager -> Web Events -> jouw pixel
//
// Zetten in Vercel: Project -> Settings -> Environment Variables (Production).
// Het VITE_-voorvoegsel is hier juist WEL de bedoeling: pixel-ID's zijn publiek
// en moeten in de browserbundel staan. (In tegenstelling tot BREVO_API_KEY.)
//
// Belangrijk: de pixels laden pas NA toestemming via de cookiebanner.
// Zie components/CookieConsent.jsx.

// Het Meta-ID staat er ook als vaste waarde: het is publiek, en zo werkt de
// pixel ook als de variabele in Vercel ooit verdwijnt.
const META_ID = import.meta.env.VITE_META_PIXEL_ID || '25217078171235997'
const TIKTOK_ID = import.meta.env.VITE_TIKTOK_PIXEL_ID

const CONSENT_KEY = 'bt-consent'

/* ── Toestemming ───────────────────────────────────────────────── */

export function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY) } catch { return null }
}

export function setConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value) } catch { /* privémodus */ }
  if (value === 'all') loadPixels()
}

export function clearConsent() {
  try { localStorage.removeItem(CONSENT_KEY) } catch { /* privémodus */ }
}

/* ── Laden ─────────────────────────────────────────────────────── */

let loaded = false

// Laadt de pixels als er toestemming is. Veilig om vaker aan te roepen.
export function initAnalytics() {
  if (getConsent() === 'all') loadPixels()
}

function loadPixels() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  if (META_ID) loadMeta(META_ID)
  if (TIKTOK_ID) loadTikTok(TIKTOK_ID)
  trackPageView() // eerste pageview; RouteTracker doet alleen de volgende
}

function injectScript(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

function loadMeta(id) {
  if (window.fbq) return
  const fbq = window.fbq = function () {
    fbq.callMethod
      ? fbq.callMethod.apply(fbq, arguments)
      : fbq.queue.push(arguments)
  }
  if (!window._fbq) window._fbq = fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  injectScript('https://connect.facebook.net/en_US/fbevents.js')
  window.fbq('init', id)
}

function loadTikTok(id) {
  if (window.ttq) return
  window.TiktokAnalyticsObject = 'ttq'
  const ttq = window.ttq = []
  ttq.methods = [
    'page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once',
    'ready', 'alias', 'group', 'enableCookie', 'disableCookie',
  ]
  ttq.setAndDefer = function (target, method) {
    target[method] = function () {
      target.push([method].concat(Array.prototype.slice.call(arguments, 0)))
    }
  }
  ttq.methods.forEach(m => ttq.setAndDefer(ttq, m))
  ttq.instance = function (key) {
    const inst = ttq._i[key] || []
    ttq.methods.forEach(m => ttq.setAndDefer(inst, m))
    return inst
  }
  ttq.load = function (key, options) {
    const url = 'https://analytics.tiktok.com/i18n/pixel/events.js'
    ttq._i = ttq._i || {}
    ttq._i[key] = []
    ttq._i[key]._u = url
    ttq._t = ttq._t || {}
    ttq._t[key] = +new Date()
    ttq._o = ttq._o || {}
    ttq._o[key] = options || {}
    injectScript(`${url}?sdkid=${key}&lib=ttq`)
  }
  ttq.load(id)
}

/* ── Events ────────────────────────────────────────────────────── */

const priceOf = p => parseFloat(String(p.price).replace('€', '').replace(',', '.').trim())
const labelOf = p => `${p.name} — ${p.sub}`

export function trackPageView() {
  if (window.fbq) window.fbq('track', 'PageView')
  if (window.ttq) window.ttq.page()
}

// Iemand bekijkt een productpagina.
export function trackViewContent(product) {
  const value = priceOf(product)
  if (window.fbq) window.fbq('track', 'ViewContent', {
    content_ids: [product.handle],
    content_name: labelOf(product),
    content_type: 'product',
    value,
    currency: 'EUR',
  })
  if (window.ttq) window.ttq.track('ViewContent', {
    contents: [{
      content_id: product.handle,
      content_name: labelOf(product),
      content_type: 'product',
      price: value,
      quantity: 1,
    }],
    value,
    currency: 'EUR',
  })
}

// Iemand legt iets in de winkelwagen.
export function trackAddToCart(product, size) {
  const value = priceOf(product)
  if (window.fbq) window.fbq('track', 'AddToCart', {
    content_ids: [product.handle],
    content_name: `${labelOf(product)} (${size})`,
    content_type: 'product',
    value,
    currency: 'EUR',
  })
  if (window.ttq) window.ttq.track('AddToCart', {
    contents: [{
      content_id: product.handle,
      content_name: `${labelOf(product)} (${size})`,
      content_type: 'product',
      price: value,
      quantity: 1,
    }],
    value,
    currency: 'EUR',
  })
}

// Iemand klikt door naar de Shopify-checkout. Dit is het laatste dat we op onze
// eigen site kunnen meten — de aankoop zelf gebeurt op Shopify en moet dáár
// gemeten worden (zie README).
export function trackInitiateCheckout(items, totalPrice) {
  if (window.fbq) window.fbq('track', 'InitiateCheckout', {
    content_ids: items.map(i => i.handle),
    content_type: 'product',
    num_items: items.reduce((s, i) => s + i.qty, 0),
    value: Number(totalPrice.toFixed(2)),
    currency: 'EUR',
  })
  if (window.ttq) window.ttq.track('InitiateCheckout', {
    contents: items.map(i => ({
      content_id: i.handle,
      content_name: `${i.name} — ${i.sub} (${i.size})`,
      content_type: 'product',
      price: i.priceNum,
      quantity: i.qty,
    })),
    value: Number(totalPrice.toFixed(2)),
    currency: 'EUR',
  })
}
