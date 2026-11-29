import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

// De merktekst staat bewust in het Engels, in alle talen: zo is hij geschreven.
const PARAGRAPHS = [
  'BANDO TIGERS is more than just a clothing brand. It’s an identity, a mindset and a way of life.',
  'Built on ambition, individuality and the courage to stand apart. We believe in creating more than clothing — we create something people can connect with, something they can represent and make their own.',
  'A Tiger doesn’t follow the crowd. It moves with confidence, stands its ground and knows its worth. That’s the mentality behind BANDO TIGERS.',
  'Every piece represents a part of that identity. Every drop tells a story. And every person who wears BANDO becomes part of something bigger.',
  'We don’t believe in fitting in. We believe in standing out, staying true to yourself and moving with purpose.',
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function StoryPage() {
  useEffect(() => { document.title = 'Who we are — BANDO TIGERS' }, [])

  return (
    <>
      <Nav />
      <main style={{ background: 'var(--black)' }}>
        <section className="story-hero" style={{ maxWidth: '900px', margin: '0 auto', padding: '12rem 4rem 5rem' }}>
          <motion.p {...fade()} style={{
            fontFamily: 'Inter', fontSize: '0.58rem', letterSpacing: '0.3em',
            textTransform: 'uppercase', color: 'var(--orange)', marginBottom: '1.2rem',
          }}>— Who we are</motion.p>
          <motion.h1 {...fade(0.1)} style={{
            fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 900,
            fontSize: 'clamp(3.2rem, 9vw, 7rem)', lineHeight: 0.95,
            color: 'var(--off-white)', margin: 0,
          }}>Bando<br />Tigers</motion.h1>
        </section>

        <motion.div {...fade(0.2)} className="story-img" style={{
          maxWidth: '620px', margin: '0 auto', padding: '0 4rem',
        }}>
          <img
            src="/images/story-bt-tees.jpg"
            alt="Drie B.T tees aan een rek: zwart, wit en groen, met From the bando to the city op de rug"
            width="941" height="1672"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </motion.div>

        <section className="story-body" style={{ maxWidth: '720px', margin: '0 auto', padding: '6rem 4rem 4rem' }}>
          {PARAGRAPHS.map((p, i) => (
            <motion.p key={i} {...fade(0.05)} style={{
              fontFamily: i === 0 ? "'Playfair Display', serif" : 'Inter',
              fontSize: i === 0 ? 'clamp(1.4rem, 3vw, 1.9rem)' : '1.02rem',
              fontWeight: i === 0 ? 700 : 300,
              lineHeight: i === 0 ? 1.4 : 1.9,
              color: i === 0 ? 'var(--off-white)' : 'rgba(242,237,230,0.75)',
              margin: '0 0 2rem',
            }}>{p}</motion.p>
          ))}
        </section>

        <section className="story-statement" style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          background: 'var(--charcoal)', padding: '7rem 4rem', textAlign: 'center',
        }}>
          <motion.p {...fade()} style={{
            fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2.4rem, 7vw, 5.5rem)', lineHeight: 0.95,
            textTransform: 'uppercase', color: 'var(--off-white)',
            maxWidth: '1000px', margin: '0 auto',
          }}>
            We are not here to follow.<br />
            <span style={{ color: 'var(--orange)' }}>We are here to make our own mark.</span>
          </motion.p>
        </section>

        <section style={{ padding: '6rem 2rem 8rem', textAlign: 'center' }}>
          <motion.p {...fade()} style={{
            fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 700,
            fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)', color: 'var(--off-white)', margin: '0 0 2.5rem',
          }}>BANDO TIGERS. Wear the mentality.</motion.p>
          <motion.a {...fade(0.1)} href="/shop" style={{
            display: 'inline-block', padding: '1.1rem 2.6rem',
            background: 'var(--off-white)', color: 'var(--black)', textDecoration: 'none',
            fontFamily: 'Inter', fontSize: '0.65rem', fontWeight: 600,
            letterSpacing: '0.28em', textTransform: 'uppercase',
          }}>Shop the collection →</motion.a>
        </section>
      </main>

      <style>{`
        @media (max-width: 700px) {
          .story-hero { padding: 8rem 1.25rem 3rem !important; }
          .story-img { padding: 0 !important; }
          .story-body { padding: 4rem 1.25rem 2rem !important; }
          .story-statement { padding: 5rem 1.25rem !important; }
        }
      `}</style>

      <Footer />
    </>
  )
}
