import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
// Vercel Web Analytics: bezoekersaantallen zonder cookies, dus zonder toestemming.
// Aanzetten in Vercel: Project -> Analytics -> Enable.
import { Analytics } from '@vercel/analytics/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Collection from './components/Collection'
import Discount from './components/Discount'
import { SALE } from './data/products'
import FireDivider from './components/FireDivider'
import Lookbook from './components/Lookbook'
import Manifesto from './components/Manifesto'
import Campaign from './components/Campaign'
import EarlyAccess from './components/EarlyAccess'
import InstagramFeed from './components/InstagramFeed'
import Footer from './components/Footer'
import ProductPage from './pages/ProductPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccess from './pages/OrderSuccess'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import CookiePage from './pages/CookiePage'
import ShopPage from './pages/ShopPage'
import ContactPage from './pages/ContactPage'
import StoryPage from './pages/StoryPage'
import NotFoundPage from './pages/NotFoundPage'
import CartDrawer from './components/CartDrawer'
import CookieConsent from './components/CookieConsent'
import { CartProvider } from './context/CartContext'
import { trackPageView } from './lib/analytics'
import { LanguageProvider } from './i18n/LanguageContext'
import './index.css'

/* Bij een paginawissel onthoudt de browser hoe ver je gescrold stond.
   Klik je onderaan de homepage op "View All Pieces", dan kom je dus
   halverwege de shoppagina terecht. Dit zet je bij elke wissel weer
   bovenaan — behalve bij een ankerlink (#collection), want dan wil je
   juist naar dat blok toe.
   Zonder 'instant' zou de smooth-scroll uit index.css de hele pagina
   zichtbaar omhoog laten glijden bij elke klik. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

// Een SPA laadt geen nieuwe pagina's, dus Meta ziet navigaties anders niet.
// De eerste pageview vuurt bij het laden van de pixel (lib/analytics.js).
let lastTrackedPath = typeof window === 'undefined' ? null : window.location.pathname

function RouteTracker() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname === lastTrackedPath) return
    lastTrackedPath = pathname
    trackPageView()
  }, [pathname])
  return null
}

function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        {!SALE.active && <Discount />}
        <Collection />
        <Manifesto />
        <Campaign />
        <EarlyAccess />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  )
}

export default function App() {

  return (
    <BrowserRouter>
      <LanguageProvider>
      <CartProvider>
        <ScrollToTop />
        <RouteTracker />
        <CartDrawer />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:handle" element={<ProductPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/cookies" element={<CookiePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <CookieConsent />
        <Analytics />
      </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}
