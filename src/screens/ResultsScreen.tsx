import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, PolarRadiusAxis
} from 'recharts'
import { dimensions } from '../data/dimensions'
import canvasConfetti from 'canvas-confetti'

interface Props {
  scores: Record<string, number>
  onRestart: () => void
}

function useCountUp(target: number, duration = 1500, delay = 600) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const start = performance.now()
      const tick = (now: number) => {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(eased * target))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, delay)
    return () => clearTimeout(timeout)
  }, [target, duration, delay])
  return count
}

const wellnessLevel = (score: number) => {
  if (score >= 8.5) return { label: 'Flourishing', color: '#4A5D52', emoji: '🌸' }
  if (score >= 7) return { label: 'Thriving', color: '#6B7D63', emoji: '🌿' }
  if (score >= 5.5) return { label: 'Growing', color: '#8B9D83', emoji: '🌱' }
  if (score >= 4) return { label: 'Nurturing', color: '#B8A96E', emoji: '🌾' }
  return { label: 'Beginning', color: '#C4836E', emoji: '🌙' }
}

export function ResultsScreen({ scores, onRestart }: Props) {
  const confettiFired = useRef(false)

  const overallScore = Math.round(
    (Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length) * 10
  ) / 10

  const animatedScore = useCountUp(Math.round(overallScore * 10), 1500, 500)
  const displayScore = animatedScore / 10

  const level = wellnessLevel(overallScore)

  const sortedDims = [...dimensions]
    .filter(d => scores[d.id] !== undefined)
    .sort((a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0))

  const strongest = sortedDims.slice(0, 2)
  const needsLove = sortedDims.slice(-2).reverse()

  const chartData = dimensions.map(d => ({
    dimension: d.name,
    score: scores[d.id] ?? 0,
    fullMark: 10,
  }))

  useEffect(() => {
    if (confettiFired.current) return
    confettiFired.current = true

    setTimeout(() => {
      canvasConfetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.4, x: 0.5 },
        colors: ['#8B9D83', '#4A5D52', '#F5F1EB', '#B8A96E', '#6B7D63'],
        scalar: 0.9,
      })
    }, 400)

    setTimeout(() => {
      canvasConfetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.3, x: 0.3 },
        colors: ['#8B9D83', '#EDE8E0', '#4A5D52'],
        scalar: 0.7,
      })
      canvasConfetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.3, x: 0.7 },
        colors: ['#B8A96E', '#8B9D83', '#4A5D52'],
        scalar: 0.7,
      })
    }, 800)
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FAFAF8 0%, #F5F1EB 60%, #EDE8E0 100%)',
      fontFamily: "'Nunito', sans-serif",
      padding: '24px 16px 48px',
    }}>
      {/* Ambient blobs */}
      <div style={{
        position: 'fixed', top: 0, right: 0, width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(139,157,131,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'fixed', bottom: 0, left: 0, width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(184,169,110,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '640px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '32px', paddingTop: '16px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            marginBottom: '20px',
          }}>
            <span style={{ fontSize: '16px' }}>🌿</span>
            <span style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '18px', fontWeight: 500, color: '#4A5D52',
            }}>tabi</span>
          </div>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(28px, 5vw, 40px)',
            fontWeight: 300, color: '#2D3B35', lineHeight: 1.2, margin: 0,
          }}>
            Your Wellness Portrait
          </h1>
        </motion.div>

        {/* Overall score card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: 'white',
            borderRadius: '24px',
            padding: '36px',
            marginBottom: '16px',
            boxShadow: '0 8px 48px rgba(45,59,53,0.09), 0 2px 8px rgba(45,59,53,0.04)',
            border: '1px solid rgba(232,228,220,0.8)',
            textAlign: 'center',
          }}
        >
          <div style={{ marginBottom: '8px' }}>
            <span style={{ fontSize: '32px' }}>{level.emoji}</span>
          </div>
          <div style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '84px', fontWeight: 600, lineHeight: 1,
            color: level.color, marginBottom: '4px',
          }}>
            {displayScore.toFixed(1)}
          </div>
          <div style={{
            fontSize: '13px', color: '#8B9D83', fontWeight: 600,
            letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '8px',
          }}>
            out of 10.0
          </div>
          <div style={{
            display: 'inline-block',
            padding: '6px 20px',
            background: `${level.color}14`,
            borderRadius: '999px',
            fontSize: '15px', fontWeight: 700,
            color: level.color,
            border: `1px solid ${level.color}30`,
          }}>
            {level.label}
          </div>
          <p style={{
            marginTop: '16px', fontSize: '14px', color: '#6B7D75',
            lineHeight: 1.7, maxWidth: '380px', margin: '16px auto 0',
          }}>
            Your overall wellness score reflects a beautiful snapshot of where you are today.
            Each dimension tells its own story.
          </p>
        </motion.div>

        {/* Radar chart card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            background: 'white',
            borderRadius: '24px',
            padding: '32px 24px',
            marginBottom: '16px',
            boxShadow: '0 4px 24px rgba(45,59,53,0.06)',
            border: '1px solid rgba(232,228,220,0.8)',
          }}
        >
          <h3 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '22px', fontWeight: 400,
            color: '#2D3B35', marginBottom: '24px', textAlign: 'center',
          }}>
            Your Wellness Landscape
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
              <PolarGrid
                stroke="#E8E4DC"
                strokeWidth={1}
              />
              <PolarAngleAxis
                dataKey="dimension"
                tick={{
                  fill: '#6B7D75',
                  fontSize: 11,
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 600,
                }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 10]}
                tick={{ fill: '#B8C0BB', fontSize: 9 }}
                tickCount={6}
                stroke="transparent"
              />
              <Radar
                name="Wellness"
                dataKey="score"
                stroke="#4A5D52"
                fill="#8B9D83"
                fillOpacity={0.25}
                strokeWidth={2}
                dot={{ fill: '#4A5D52', strokeWidth: 0, r: 4 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Strengths & opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: '12px', marginBottom: '16px',
          }}
        >
          {/* Strengths */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '24px',
            boxShadow: '0 4px 20px rgba(45,59,53,0.05)',
            border: '1px solid rgba(232,228,220,0.8)',
          }}>
            <div style={{ marginBottom: '14px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#4A5D52' }}>
                ✦ Strengths
              </span>
            </div>
            {strongest.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '8px 10px',
                  background: `${d.color}10`,
                  borderRadius: '10px',
                  marginBottom: '6px',
                  border: `1px solid ${d.color}20`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '14px' }}>{d.icon}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#2D3B35' }}>{d.name}</span>
                </div>
                <span style={{
                  fontSize: '14px', fontWeight: 700,
                  color: d.color,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}>
                  {scores[d.id]}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Growth areas */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '24px',
            boxShadow: '0 4px 20px rgba(45,59,53,0.05)',
            border: '1px solid rgba(232,228,220,0.8)',
          }}>
            <div style={{ marginBottom: '14px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#B8A96E' }}>
                🌱 To Nurture
              </span>
            </div>
            {needsLove.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '8px 10px',
                  background: '#FBF8F2',
                  borderRadius: '10px',
                  marginBottom: '6px',
                  border: '1px solid #EDE8E0',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '14px' }}>{d.icon}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#2D3B35' }}>{d.name}</span>
                </div>
                <span style={{
                  fontSize: '14px', fontWeight: 700,
                  color: '#B8A96E',
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                }}>
                  {scores[d.id]}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Full dimension breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{
            background: 'white', borderRadius: '24px', padding: '28px',
            marginBottom: '24px',
            boxShadow: '0 4px 20px rgba(45,59,53,0.05)',
            border: '1px solid rgba(232,228,220,0.8)',
          }}
        >
          <h3 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '20px', fontWeight: 400, color: '#2D3B35',
            marginBottom: '20px',
          }}>
            All 8 Dimensions
          </h3>
          {dimensions.map((d, i) => {
            const score = scores[d.id] ?? 0
            const pct = (score / 10) * 100
            return (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75 + i * 0.06 }}
                style={{ marginBottom: '14px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '14px' }}>{d.icon}</span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#2D3B35' }}>{d.name}</span>
                    <span style={{ fontSize: '11px', color: '#A8B8A2' }}>· {d.subtitle}</span>
                  </div>
                  <span style={{
                    fontSize: '15px', fontWeight: 700,
                    color: d.color,
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                  }}>
                    {score}/10
                  </span>
                </div>
                <div style={{
                  height: '6px', background: '#F0EDE6', borderRadius: '9999px',
                  overflow: 'hidden',
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 0.8 + i * 0.06, duration: 0.6, ease: 'easeOut' }}
                    style={{
                      height: '100%', borderRadius: '9999px',
                      background: `linear-gradient(90deg, ${d.color}90, ${d.color})`,
                    }}
                  />
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{
            background: 'linear-gradient(135deg, #3A4D42 0%, #4A5D52 50%, #6B7D63 100%)',
            borderRadius: '24px', padding: '36px 32px',
            textAlign: 'center',
            boxShadow: '0 12px 40px rgba(74,93,82,0.25)',
          }}
        >
          <span style={{ fontSize: '28px', display: 'block', marginBottom: '12px' }}>🌿</span>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '28px', fontWeight: 300,
            color: 'white', marginBottom: '12px', lineHeight: 1.3,
          }}>
            Begin your wellness journey<br />
            <em>with intention.</em>
          </h3>
          <p style={{
            fontSize: '14px', color: 'rgba(255,255,255,0.75)',
            lineHeight: 1.7, marginBottom: '28px', maxWidth: '360px', margin: '0 auto 28px',
          }}>
            tabi is a wellbeing companion built around your unique wellness portrait.
            Join the waitlist to be first to experience it.
          </p>

          {/* Shimmer CTA */}
          <button
            onClick={() => window.open('https://tabiwellbeing.com', '_blank')}
            style={{
              position: 'relative', overflow: 'hidden',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              border: '1.5px solid rgba(255,255,255,0.35)',
              color: 'white', borderRadius: '14px',
              padding: '16px 40px',
              fontSize: '15px', fontFamily: "'Nunito', sans-serif",
              fontWeight: 700, cursor: 'pointer',
              letterSpacing: '0.3px',
              transition: 'all 0.3s ease',
              marginBottom: '12px',
              display: 'block', width: '100%', maxWidth: '280px',
              margin: '0 auto 12px',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.25)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <span style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 2.5s infinite',
            }} />
            <span style={{ position: 'relative' }}>✦ Join tabi Waitlist</span>
          </button>

          <button
            onClick={onRestart}
            style={{
              background: 'transparent', border: 'none',
              color: 'rgba(255,255,255,0.6)', fontSize: '13px',
              fontFamily: "'Nunito', sans-serif",
              cursor: 'pointer', padding: '8px 16px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.9)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
          >
            ↩ Take the assessment again
          </button>
        </motion.div>

        {/* Footer */}
        <div style={{
          textAlign: 'center', marginTop: '32px',
          fontSize: '11px', color: '#A8B8A2',
        }}>
          tabiwellbeing.com · Your data never leaves this device
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  )
}
