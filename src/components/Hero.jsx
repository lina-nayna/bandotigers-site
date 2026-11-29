import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'

/* Slideshow bovenaan de homepage. Een foto toevoegen of weghalen: alleen
   deze lijst aanpassen. 'pos' bepaalt welk deel van de foto in beeld
   blijft op een breed scherm (de foto's zijn staand, dus er valt boven
   en onder iets weg). */
const SLIDES = [
  { src: '/images/hero-motor.jpeg',   pos: 'center 45%' },
  { src: '/images/hero-crew.jpeg',    pos: 'center 12%' },
  { src: '/images/hero-gklasse.jpeg', pos: 'center 55%' },
  { src: '/images/hero-auto.jpeg',    pos: 'center 50%' },
  { src: '/images/g.jpeg',            pos: 'center 30%' },
]
const SLIDE_MS = 5000

export default function Hero() {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    // Wie 'minder beweging' heeft ingesteld, krijgt alleen de eerste foto.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [])

  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const imgScale   = useTransform(scrollYProgress, [0, 1], [1.08, 1.22])
  const imgOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.3])
  const textY      = useTransform(scrollYProgress, [0, 1], [0, 160])
  const textOpacity= useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} style={{
      position: 'relative', minHeight: '100dvh', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      /* ruimte voor salebalk + navigatie bovenaan en de scroll-indicator onderaan */
      padding: '10rem 0 8rem', boxSizing: 'border-box',
    }}>
      {/* Cinematic background image */}
      <motion.div style={{
        position: 'absolute', inset: 0,
        scale: imgScale, opacity: imgOpacity,
      }}>
        <AnimatePresence initial={false}>
          <motion.img
            key={SLIDES[slide].src}
            src={SLIDES[slide].src}
            alt=""
            aria-hidden="true"
            fetchpriority={slide === 0 ? 'high' : undefined}
            decoding="async"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%', objectFit: 'cover',
              objectPosition: SLIDES[slide].pos,
              filter: 'brightness(0.45) contrast(1.1)',
            }}
          />
        </AnimatePresence>
        {/* De volgende foto alvast laden, zodat de overgang niet hapert */}
        <link rel="preload" as="image" href={SLIDES[(slide + 1) % SLIDES.length].src} />
        {/* Gradient overlays for cinematic depth */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.9) 100%)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%)',
        }} />
      </motion.div>

      {/* Hero text */}
      <motion.div className="hero-text" style={{ position: 'relative', zIndex: 2, textAlign: 'center', y: textY, opacity: textOpacity }}>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1.5, delay: 1 }}
          style={{
            fontSize: '0.65rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', color: 'var(--silver)',
            marginBottom: '2rem', fontFamily: 'Inter, sans-serif',
          }}
        >
          {t('hero.eyebrow')}
        </motion.p>

        {/* Main title */}
        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 'clamp(4.5rem, min(12vw, 17vh), 11rem)',
              fontWeight: 900, lineHeight: 0.9,
              color: 'var(--off-white)',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            Bando<br />
            <em style={{ fontStyle: 'italic', color: 'var(--cream)' }}>Tigers</em>
          </motion.h1>
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '120px', height: '1px',
            background: 'var(--silver)', margin: '2.5rem auto',
            transformOrigin: 'left',
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          style={{
            fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)',
            letterSpacing: '0.28em', textTransform: 'uppercase',
            color: 'var(--silver)', fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
          }}
        >
          Victory is reserved for those who are willing to pay its price
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#collection" className="hero-cta" style={{
            padding: '1rem 2.8rem', background: 'var(--off-white)',
            color: 'var(--black)', fontSize: '0.68rem', letterSpacing: '0.2em',
            textTransform: 'uppercase', textDecoration: 'none',
            fontFamily: 'Inter, sans-serif', transition: 'opacity 0.3s',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            {t('hero.cta')}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%',
          transform: 'translateX(-50%)', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '0.75rem', zIndex: 2,
        }}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.25em', color: 'var(--silver)', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
          {t('hero.scroll')}
        </span>
        <motion.div
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '50px', background: 'linear-gradient(to bottom, var(--silver), transparent)', transformOrigin: 'top' }}
        />
      </motion.div>

      <style>{`
        /* Laag scherm: scroll-indicator weg, anders botst hij met de knop */
        @media (max-height: 720px) {
          .hero-scroll { display: none !important; }
        }
        @media (max-width: 768px) {
          .hero-text { padding: 0 1.5rem !important; }
          .hero-cta { padding: 1.15rem 2.2rem !important; }
        }
      `}</style>
    </section>
  )
}
