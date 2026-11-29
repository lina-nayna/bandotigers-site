import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getConsent, setConsent, initAnalytics } from '../lib/analytics'

// Cookiebanner. In de EU mogen marketingpixels (Meta, TikTok) pas laden nadat
// iemand daar actief toestemming voor geeft — vandaar dat dit component de
// pixels aanstuurt en niet andersom.
//
// Van gedachten veranderen kan via de knop op /cookies, die het event
// 'bt-consent-reset' afvuurt waarna deze banner terugkomt.
export default function CookieConsent() {
  // Direct uit localStorage: anders flitst de banner even bij wie al gekozen heeft.
  const [visible, setVisible] = useState(() => !getConsent())

  useEffect(() => {
    initAnalytics()

    const reopen = () => setVisible(true)
    window.addEventListener('bt-consent-reset', reopen)
    return () => window.removeEventListener('bt-consent-reset', reopen)
  }, [])

  const choose = (value) => {
    setConsent(value)
    setVisible(false)
  }

  const button = (filled) => ({
    fontFamily: 'Inter',
    fontSize: '0.6rem',
    fontWeight: 600,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    padding: '0.85rem 1.6rem',
    border: `1px solid ${filled ? 'var(--orange)' : 'rgba(255,255,255,0.25)'}`,
    background: filled ? 'var(--orange)' : 'transparent',
    color: filled ? 'var(--off-white)' : 'var(--silver)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'opacity 0.2s',
  })

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Cookievoorkeuren"
          style={{
            position: 'fixed',
            bottom: 0, left: 0, right: 0,
            zIndex: 9000,
            background: 'var(--charcoal)',
            borderTop: '1px solid var(--border)',
            padding: '1.6rem 2rem',
          }}
        >
          <div className="bt-consent-inner" style={{
            maxWidth: '1300px', margin: '0 auto',
            display: 'flex', alignItems: 'center', gap: '2rem',
            justifyContent: 'space-between', flexWrap: 'wrap',
          }}>
            <p style={{
              fontFamily: 'Inter', fontSize: '0.72rem',
              color: 'rgba(242,237,230,0.7)', lineHeight: 1.7,
              maxWidth: '620px', margin: 0,
            }}>
              We gebruiken cookies om te zien hoe de site gebruikt wordt en om je
              relevante advertenties te tonen. Alleen met jouw toestemming.{' '}
              <Link to="/cookies" style={{ color: 'var(--silver)', textDecoration: 'underline' }}>
                Meer lezen
              </Link>
            </p>

            <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
              <button onClick={() => choose('necessary')} style={button(false)}>
                Alleen noodzakelijk
              </button>
              <button onClick={() => choose('all')} style={button(true)}>
                Accepteren
              </button>
            </div>
          </div>

          <style>{`
            @media (max-width: 700px) {
              .bt-consent-inner { flex-direction: column; align-items: flex-start; gap: 1.2rem; }
              .bt-consent-inner button { flex: 1; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
