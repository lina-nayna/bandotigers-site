import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'

function EditorialRow({ left, right, reversed = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      className="editorial-row"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'grid',
        gridTemplateColumns: reversed ? '1fr 1.6fr' : '1.6fr 1fr',
        gap: '1.5rem', marginBottom: '1.5rem',
      }}
    >
      {(reversed ? [right, left] : [left, right]).map((item, i) => (
        <div key={i} style={{ position: 'relative', overflow: 'hidden' }}>
          {typeof item === 'string' ? (
            <>
              <img src={item} alt="" aria-hidden="true" className="editorial-img" style={{
                width: '100%', height: '100%',
                objectFit: 'cover', display: 'block',
                filter: 'brightness(0.78)',
                aspectRatio: '4/5',
              }} />
              <motion.div
                whileHover={{ scaleX: 1 }}
                initial={{ scaleX: 0 }}
                style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  height: '2px', background: 'var(--off-white)',
                  transformOrigin: 'left',
                  transition: 'transform 0.5s ease',
                }}
              />
            </>
          ) : (
            <div className="editorial-text" style={{
              background: 'var(--charcoal2)',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', padding: '4rem 3rem',
              height: '100%', minHeight: '300px',
              border: '1px solid rgba(255,255,255,0.06)',
            }}>
              {item}
            </div>
          )}
        </div>
      ))}
    </motion.div>
  )
}

export default function Campaign() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="campaign" style={{ background: 'var(--black)', padding: '8rem 3rem' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* Header */}
        <div className="campaign-header" style={{ marginBottom: '5rem' }}>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            ref={ref}
            style={{
              fontSize: '0.62rem', letterSpacing: '0.25em',
              textTransform: 'uppercase', color: 'var(--silver)',
              fontFamily: 'Inter, sans-serif', marginBottom: '1rem',
            }}
          >{t('campaign.label')}</motion.p>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: 900, color: 'var(--off-white)',
            textTransform: 'uppercase', lineHeight: 0.95,
          }}>
            The Editorial
          </h2>
        </div>

        {/* Editorial grid */}
        <EditorialRow
          left="/images/h.jpeg"
          right={
            <>
              <p style={{
                fontSize: '0.62rem', letterSpacing: '0.22em',
                textTransform: 'uppercase', color: 'var(--silver)',
                fontFamily: 'Inter, sans-serif', marginBottom: '1.5rem',
              }}>{t('campaign.ch1')}</p>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900, color: 'var(--off-white)',
                lineHeight: 1.05, marginBottom: '1.5rem',
                textTransform: 'uppercase',
              }}>
                The Machine<br />
                <em style={{ fontStyle: 'italic', color: 'var(--silver)' }}>Never Stops</em>
              </h3>
              <p style={{
                color: 'var(--silver)', fontSize: '0.82rem',
                lineHeight: 1.85, fontFamily: 'Inter, sans-serif',
                fontWeight: 300, marginBottom: '2.5rem',
              }}>
                {t('campaign.ch1.body')}
              </p>
              <Link to="/shop" style={{
                fontSize: '0.65rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'var(--off-white)',
                textDecoration: 'none', fontFamily: 'Inter, sans-serif',
                borderBottom: '1px solid rgba(255,255,255,0.3)',
                paddingBottom: '0.3rem',
              }} className="editorial-link tap-link">{t('campaign.ch1.cta')}</Link>
            </>
          }
        />

        <EditorialRow
          left={
            <>
              <p style={{
                fontSize: '0.62rem', letterSpacing: '0.22em',
                textTransform: 'uppercase', color: 'var(--silver)',
                fontFamily: 'Inter, sans-serif', marginBottom: '1.5rem',
              }}>{t('campaign.ch2')}</p>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900, color: 'var(--off-white)',
                lineHeight: 1.05, marginBottom: '1.5rem',
                textTransform: 'uppercase',
              }}>
                Packed<br />
                <em style={{ fontStyle: 'italic', color: 'var(--silver)' }}>With Care</em>
              </h3>
              <p style={{
                color: 'var(--silver)', fontSize: '0.82rem',
                lineHeight: 1.85, fontFamily: 'Inter, sans-serif',
                fontWeight: 300, marginBottom: '2.5rem',
              }}>
                {t('campaign.ch2.body')}
              </p>
              <Link to="/shop" style={{
                fontSize: '0.65rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'var(--off-white)',
                textDecoration: 'none', fontFamily: 'Inter, sans-serif',
                borderBottom: '1px solid rgba(255,255,255,0.3)',
                paddingBottom: '0.3rem',
              }} className="editorial-link tap-link">{t('campaign.ch2.cta')}</Link>
            </>
          }
          right="/images/a.jpeg"
          reversed
        />

        {/* Full width cinematic image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', overflow: 'hidden', marginTop: '1.5rem' }}
        >
          <img src="/images/bt-tees-nacht.jpg" alt="B.T tees in zwart, groen en wit aan een rek in een parkeergarage" className="campaign-cinematic" style={{
            width: '100%', height: '70vh', objectFit: 'cover',
            objectPosition: 'center 68%',
            filter: 'brightness(0.6) contrast(1.05)',
            display: 'block',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            textAlign: 'center',
          }}>
            <p style={{
              fontSize: '0.62rem', letterSpacing: '0.28em',
              textTransform: 'uppercase', color: 'var(--silver)',
              fontFamily: 'Inter, sans-serif', marginBottom: '1.5rem',
            }}>{t('campaign.riders')}</p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(3rem, 8vw, 8rem)',
              fontWeight: 900, color: 'var(--off-white)',
              lineHeight: 0.9, textTransform: 'uppercase',
              textShadow: '0 4px 40px rgba(0,0,0,0.8)',
            }}>
              From the bando<br />
              <em style={{ fontStyle: 'italic' }}>to the city</em>
            </h2>
            <Link to="/shop" className="tap-link" style={{
              marginTop: '2rem', fontFamily: 'Inter, sans-serif', fontSize: '0.62rem',
              letterSpacing: '0.28em', textTransform: 'uppercase',
              color: 'var(--off-white)', textDecoration: 'none',
              borderBottom: '1px solid rgba(242,237,230,0.5)', paddingBottom: '0.3rem',
            }}>Shop →</Link>
          </div>
        </motion.div>

      </div>

      <style>{`
        /* Tablet: houd twee kolommen, maar geef de tekst meer lucht */
        @media (max-width: 1024px) {
          .campaign { padding: 6rem 2rem !important; }
          .editorial-text { padding: 3rem 2rem !important; }
        }
        /* Mobiel: stapel de kolommen onder elkaar */
        @media (max-width: 768px) {
          .campaign { padding: 4.5rem 1.25rem !important; }
          .campaign-header { margin-bottom: 3rem !important; }
          .editorial-row {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
            margin-bottom: 2.5rem !important;
          }
          .editorial-img { aspect-ratio: 3/4 !important; }
          .editorial-text {
            padding: 2.5rem 1.5rem !important;
            min-height: 0 !important;
            border-top: none !important;
          }
          .editorial-link { align-self: flex-start !important; }
          .campaign-cinematic { height: 60vh !important; }
        }
      `}</style>
    </section>
  )
}
