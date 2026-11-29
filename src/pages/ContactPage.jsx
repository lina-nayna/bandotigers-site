import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { useLang } from '../i18n/LanguageContext'

const CONTACT_EMAIL = 'bandotiger@hotmail.com'

const SOCIALS = [
  { key: 'instagram', name: 'Instagram', handle: '@bandotigers', href: 'https://www.instagram.com/bandotigers' },
  { key: 'tiktok', name: 'TikTok', handle: '@bandotigers', href: 'https://www.tiktok.com/@bandotigers' },
  { key: 'snapchat', name: 'Snapchat', handle: 'bandotigers', href: 'https://www.snapchat.com/add/bandotigers' },
]

const TEXT = {
  label: { nl: 'Contact', en: 'Contact', fr: 'Contact' },
  title: { nl: 'Spreek ons aan', en: 'Get in touch', fr: 'Contacte-nous' },
  intro: {
    nl: 'Vraag over je bestelling, je maat of een samenwerking? Stuur ons een bericht via de weg die jij wilt. We proberen zo snel mogelijk te antwoorden.',
    en: 'Question about your order, your size or a collab? Message us wherever suits you. We try to reply as fast as we can.',
    fr: 'Une question sur ta commande, ta taille ou une collab ? Écris-nous où tu veux. On essaie de répondre le plus vite possible.',
  },
  email: { nl: 'E-mail', en: 'Email', fr: 'E-mail' },
  emailHint: {
    nl: 'Handig voor bestellingen: zet je bestelnummer erbij.',
    en: 'Best for orders: include your order number.',
    fr: 'Idéal pour les commandes : indique ton numéro de commande.',
  },
  dm: { nl: 'Stuur ons een DM', en: 'Send us a DM', fr: 'Envoie-nous un DM' },
  snap: { nl: 'Voeg ons toe', en: 'Add us', fr: 'Ajoute-nous' },
  open: { nl: 'Openen', en: 'Open', fr: 'Ouvrir' },
}

export default function ContactPage() {
  const { lang } = useLang()
  const tx = (k) => TEXT[k][lang] ?? TEXT[k].en

  useEffect(() => { document.title = `${tx('label')} — BANDO TIGERS` }, [lang]) // eslint-disable-line react-hooks/exhaustive-deps

  const cards = [
    { key: 'email', name: tx('email'), handle: CONTACT_EMAIL, hint: tx('emailHint'), href: `mailto:${CONTACT_EMAIL}` },
    ...SOCIALS.map(s => ({ ...s, hint: s.key === 'snapchat' ? tx('snap') : tx('dm'), external: true })),
  ]

  return (
    <>
      <Nav />
      <main style={{ background: 'var(--black)', minHeight: '100vh' }}>
        <div className="contact-wrap" style={{ maxWidth: '900px', margin: '0 auto', padding: '12rem 4rem 8rem' }}>
          <p style={{
            fontFamily: 'Inter', fontSize: '0.58rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', color: 'var(--orange)', marginBottom: '1.2rem',
          }}>— {tx('label')}</p>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 900,
            fontSize: 'clamp(3rem, 7vw, 5.5rem)', lineHeight: 1, color: 'var(--off-white)',
            margin: '0 0 1.8rem',
          }}>{tx('title')}</h1>
          <p style={{
            fontFamily: 'Inter', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 300,
            color: 'rgba(242,237,230,0.7)', maxWidth: '560px', margin: '0 0 4rem',
          }}>{tx('intro')}</p>

          <div className="contact-grid" style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1px',
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.08)',
          }}>
            {cards.map((c, i) => (
              <motion.a
                key={c.key}
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                className="contact-card"
                style={{
                  display: 'flex', flexDirection: 'column', gap: '0.6rem',
                  padding: '2.4rem 2rem', background: 'var(--black)',
                  textDecoration: 'none', minHeight: '190px', transition: 'background 0.3s',
                }}
              >
                <span style={{
                  fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
                  fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase',
                  color: 'var(--orange)',
                }}>{c.name}</span>
                <span style={{
                  fontFamily: "'Playfair Display', serif", fontWeight: 700,
                  fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', color: 'var(--off-white)',
                  overflowWrap: 'anywhere',
                }}>{c.handle}</span>
                <span style={{
                  fontFamily: 'Inter', fontSize: '0.78rem', fontWeight: 300,
                  color: 'rgba(242,237,230,0.55)', lineHeight: 1.6,
                }}>{c.hint}</span>
                <span style={{
                  marginTop: 'auto', fontFamily: 'Inter', fontSize: '0.6rem', fontWeight: 600,
                  letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--silver)',
                }}>{tx('open')} →</span>
              </motion.a>
            ))}
          </div>
        </div>
      </main>

      <style>{`
        .contact-card:hover { background: var(--charcoal) !important; }
        @media (max-width: 700px) {
          .contact-wrap { padding: 8rem 1.25rem 5rem !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-card { min-height: 0 !important; padding: 1.8rem 1.4rem !important; }
        }
      `}</style>

      <Footer />
    </>
  )
}
