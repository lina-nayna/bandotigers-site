import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { useLang } from '../i18n/LanguageContext'

const TEXT = {
  title: { nl: 'Deze pagina bestaat niet', en: 'This page doesn’t exist', fr: 'Cette page n’existe pas' },
  body: { nl: 'De link klopt niet of de pagina is verhuisd.', en: 'The link is wrong or the page has moved.', fr: 'Le lien est incorrect ou la page a été déplacée.' },
  cta: { nl: 'Naar de shop →', en: 'Go to the shop →', fr: 'Voir la boutique →' },
}

export default function NotFoundPage() {
  const { lang } = useLang()
  const l = TEXT.title[lang] ? lang : 'en'
  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh' }}>
      <Nav />
      <main style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '12rem 1.5rem 6rem' }}>
        <p style={{ fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--silver)', fontFamily: 'Inter, sans-serif', marginBottom: '1.5rem' }}>404</p>
        <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(2.2rem, 6vw, 4rem)', fontWeight: 900, color: 'var(--off-white)', lineHeight: 1.05, marginBottom: '1.2rem' }}>{TEXT.title[l]}</h1>
        <p style={{ color: 'var(--silver)', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', marginBottom: '2.5rem' }}>{TEXT.body[l]}</p>
        <Link to="/shop" style={{ padding: '1rem 2.8rem', background: 'var(--off-white)', color: 'var(--black)', fontSize: '0.68rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', fontFamily: 'Inter, sans-serif' }}>{TEXT.cta[l]}</Link>
      </main>
      <Footer />
    </div>
  )
}
