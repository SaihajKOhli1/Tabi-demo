import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { dimensions } from '../data/dimensions'

interface Props {
  onStart: () => void
}

export function WelcomeScreen({ onStart }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)

  // Border beam animation via CSS
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    let angle = 0
    const interval = setInterval(() => {
      angle = (angle + 1) % 360
      card.style.setProperty('--beam-angle', `${angle}deg`)
    }, 16)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #FAFAF8 0%, #F5F1EB 50%, #EDE8E0 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        fontFamily: "'Nunito', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Organic background blobs */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(139,157,131,0.15) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-5%', left: '-8%', width: '350px', height: '350px',
        background: 'radial-gradient(circle, rgba(74,93,82,0.1) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '40%', left: '5%', width: '200px', height: '200px',
        background: 'radial-gradient(circle, rgba(184,169,110,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%', maxWidth: '560px', position: 'relative' }}
      >
        {/* Logo / brand mark */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '32px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '8px 20px',
            background: 'rgba(74,93,82,0.08)',
            borderRadius: '999px',
            border: '1px solid rgba(74,93,82,0.15)',
          }}>
            <span style={{ fontSize: '18px' }}>🌿</span>
            <span style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '20px', fontWeight: 500,
              color: '#4A5D52', letterSpacing: '0.5px',
            }}>tabi</span>
            <span style={{ fontSize: '11px', color: '#8B9D83', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase' }}>wellbeing</span>
          </div>
        </motion.div>

        {/* Main card with border beam */}
        <div
          ref={cardRef}
          style={{
            position: 'relative',
            borderRadius: '24px',
            padding: '2px',
            background: `conic-gradient(from var(--beam-angle, 0deg), transparent 0deg, rgba(139,157,131,0.6) 60deg, rgba(74,93,82,0.4) 90deg, transparent 120deg, transparent 360deg)`,
            '--beam-angle': '0deg',
          } as React.CSSProperties}
        >
          <div style={{
            background: 'white',
            borderRadius: '22px',
            padding: '48px 40px',
            boxShadow: '0 8px 48px rgba(45,59,53,0.08), 0 2px 8px rgba(45,59,53,0.04)',
          }}>
            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              style={{ textAlign: 'center', marginBottom: '20px' }}
            >
              {/* Animated gradient text */}
              <h1 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 300,
                lineHeight: 1.15,
                marginBottom: '4px',
                background: 'linear-gradient(135deg, #2D3B35 0%, #4A5D52 40%, #8B9D83 70%, #4A5D52 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradient-shift 4s linear infinite',
              }}>
                Discover Your
              </h1>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 600,
                fontStyle: 'italic',
                lineHeight: 1.15,
                marginBottom: '0',
                background: 'linear-gradient(135deg, #4A5D52 0%, #8B9D83 50%, #6B7D63 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradient-shift 4s linear infinite reverse',
              }}>
                Wellness Balance
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              style={{
                textAlign: 'center',
                color: '#6B7D75',
                fontSize: '15px',
                lineHeight: 1.7,
                marginBottom: '36px',
              }}
            >
              A mindful 3-minute assessment across 8 dimensions of wellbeing.
              Discover where you thrive and where you might gently grow.
            </motion.p>

            {/* 8 dimension pills */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{
                display: 'flex', flexWrap: 'wrap', gap: '8px',
                justifyContent: 'center', marginBottom: '36px',
              }}
            >
              {dimensions.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.65 + i * 0.04, duration: 0.4 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                    padding: '5px 12px',
                    background: '#F5F1EB',
                    borderRadius: '999px',
                    fontSize: '12px',
                    color: '#4A5D52',
                    fontWeight: 600,
                    border: '1px solid #E8E4DC',
                    letterSpacing: '0.2px',
                  }}
                >
                  <span style={{ fontSize: '13px' }}>{d.icon}</span>
                  {d.name}
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button - Shimmer effect */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              style={{ textAlign: 'center' }}
            >
              <button
                onClick={onStart}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #4A5D52, #6B7D63)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '14px',
                  padding: '16px 48px',
                  fontSize: '16px',
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 700,
                  cursor: 'pointer',
                  letterSpacing: '0.3px',
                  boxShadow: '0 4px 20px rgba(74,93,82,0.3)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  const btn = e.currentTarget
                  btn.style.transform = 'translateY(-2px)'
                  btn.style.boxShadow = '0 8px 28px rgba(74,93,82,0.4)'
                }}
                onMouseLeave={e => {
                  const btn = e.currentTarget
                  btn.style.transform = 'translateY(0)'
                  btn.style.boxShadow = '0 4px 20px rgba(74,93,82,0.3)'
                }}
              >
                {/* Shimmer overlay */}
                <span style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 2.5s infinite',
                  borderRadius: 'inherit',
                }} />
                <span style={{ position: 'relative' }}>Begin Your Journey</span>
              </button>

              <p style={{ marginTop: '16px', fontSize: '12px', color: '#8B9D83' }}>
                ✦ 8 questions · ~3 minutes · completely free
              </p>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          style={{ textAlign: 'center', marginTop: '24px', fontSize: '12px', color: '#A8B8A2' }}
        >
          tabiwellbeing.com · Your responses are private
        </motion.p>
      </motion.div>

      <style>{`
        @keyframes gradient-shift {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  )
}
