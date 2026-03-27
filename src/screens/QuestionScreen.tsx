import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Dimension } from '../data/dimensions'

interface Props {
  dimension: Dimension
  index: number
  total: number
  initialValue: number
  onNext: (score: number) => void
  onBack: () => void
}

const scoreFeedback: Record<number, string> = {
  1: 'Needs urgent attention',
  2: 'Struggling significantly',
  3: 'Room for growth',
  4: 'Below where you\'d like to be',
  5: 'Moderate — a balanced starting point',
  6: 'Doing reasonably well',
  7: 'Feeling good here',
  8: 'Thriving in this area',
  9: 'Exceptionally strong',
  10: 'Absolutely flourishing',
}

export function QuestionScreen({ dimension, index, total, initialValue, onNext, onBack }: Props) {
  const [value, setValue] = useState(initialValue)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [key, setKey] = useState(dimension.id)

  useEffect(() => {
    setValue(initialValue)
    setKey(dimension.id)
  }, [dimension.id, initialValue])

  const progress = ((index) / total) * 100

  const handleNext = () => {
    setDirection(1)
    onNext(value)
  }

  const handleBack = () => {
    setDirection(-1)
    onBack()
  }

  // Dynamic slider fill color
  const sliderPercent = ((value - 1) / 9) * 100

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FAFAF8 0%, #F5F1EB 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      fontFamily: "'Nunito', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ambient background */}
      <div style={{
        position: 'absolute', top: '0', right: '0', width: '300px', height: '300px',
        background: `radial-gradient(circle, ${dimension.color}18 0%, transparent 70%)`,
        pointerEvents: 'none', transition: 'background 0.6s ease',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '-5%', width: '250px', height: '250px',
        background: 'radial-gradient(circle, rgba(74,93,82,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', maxWidth: '560px', position: 'relative' }}>
        {/* Header: logo + step counter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '16px' }}>🌿</span>
            <span style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '18px', fontWeight: 500, color: '#4A5D52',
            }}>tabi</span>
          </div>
          <div style={{
            fontSize: '12px', fontWeight: 700, color: '#8B9D83',
            letterSpacing: '1px', textTransform: 'uppercase',
          }}>
            {index + 1} of {total}
          </div>
        </div>

        {/* Progress bar */}
        <div style={{
          height: '4px', background: '#E8E4DC',
          borderRadius: '9999px', marginBottom: '32px', overflow: 'hidden',
        }}>
          <motion.div
            style={{
              height: '100%', borderRadius: '9999px',
              background: 'linear-gradient(90deg, #8B9D83, #4A5D52)',
            }}
            initial={{ width: `${((index) / total) * 100}%` }}
            animate={{ width: `${((index + 1) / total) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        {/* Unused variable fix */}
        {progress > -1 && null}

        {/* Question card */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={key}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '40px 36px',
              boxShadow: '0 8px 48px rgba(45,59,53,0.08), 0 2px 8px rgba(45,59,53,0.04)',
              border: '1px solid rgba(232,228,220,0.8)',
            }}>
              {/* Dimension badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '8px 16px',
                background: `${dimension.color}14`,
                borderRadius: '12px',
                border: `1px solid ${dimension.color}30`,
                marginBottom: '24px',
              }}>
                <span style={{ fontSize: '20px' }}>{dimension.icon}</span>
                <div>
                  <div style={{
                    fontSize: '13px', fontWeight: 700,
                    color: dimension.color, letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                  }}>{dimension.name}</div>
                  <div style={{ fontSize: '11px', color: '#8B9D83' }}>{dimension.subtitle}</div>
                </div>
              </div>

              {/* Question */}
              <h2 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(22px, 4vw, 28px)',
                fontWeight: 400,
                lineHeight: 1.4,
                color: '#2D3B35',
                marginBottom: '12px',
              }}>
                {dimension.question}
              </h2>

              <p style={{
                fontSize: '13px', color: '#8B9D83',
                marginBottom: '36px', lineHeight: 1.6,
              }}>
                {dimension.description}
              </p>

              {/* Score display */}
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <motion.div
                  key={value}
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    display: 'inline-flex', alignItems: 'baseline', gap: '4px',
                  }}
                >
                  <span style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '64px', fontWeight: 600, lineHeight: 1,
                    color: dimension.color,
                  }}>{value}</span>
                  <span style={{ fontSize: '20px', color: '#B8C0BB', fontWeight: 300 }}>/10</span>
                </motion.div>
                <motion.p
                  key={`label-${value}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    fontSize: '13px', color: '#6B7D75',
                    fontStyle: 'italic', marginTop: '4px',
                  }}
                >
                  {scoreFeedback[value]}
                </motion.p>
              </div>

              {/* Slider */}
              <div style={{ marginBottom: '12px', position: 'relative' }}>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={value}
                  onChange={e => setValue(Number(e.target.value))}
                  className="tabi-slider"
                  style={{
                    background: `linear-gradient(to right, ${dimension.color} ${sliderPercent}%, #E8E4DC ${sliderPercent}%)`,
                  }}
                />
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginTop: '10px',
                }}>
                  <span style={{ fontSize: '11px', color: '#A8B8A2', fontWeight: 600 }}>
                    1 · {dimension.lowLabel}
                  </span>
                  <span style={{ fontSize: '11px', color: '#A8B8A2', fontWeight: 600 }}>
                    {dimension.highLabel} · 10
                  </span>
                </div>
              </div>

              {/* Dot indicators */}
              <div style={{
                display: 'flex', justifyContent: 'center', gap: '6px',
                marginBottom: '32px', marginTop: '8px',
              }}>
                {Array.from({ length: 10 }, (_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: i + 1 === value ? 1.4 : 1,
                      background: i + 1 <= value ? dimension.color : '#E8E4DC',
                    }}
                    transition={{ duration: 0.2 }}
                    style={{
                      width: '7px', height: '7px', borderRadius: '50%',
                      cursor: 'pointer',
                    }}
                    onClick={() => setValue(i + 1)}
                  />
                ))}
              </div>

              {/* Navigation */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={handleBack}
                  style={{
                    flex: 1,
                    padding: '14px',
                    background: 'transparent',
                    border: '1.5px solid #E8E4DC',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 600,
                    color: '#6B7D75',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#8B9D83'
                    e.currentTarget.style.color = '#4A5D52'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#E8E4DC'
                    e.currentTarget.style.color = '#6B7D75'
                  }}
                >
                  ← Back
                </button>

                <button
                  onClick={handleNext}
                  style={{
                    flex: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    padding: '14px',
                    background: `linear-gradient(135deg, ${dimension.color}, #4A5D52)`,
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 700,
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: `0 4px 16px ${dimension.color}40`,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-1px)'
                    e.currentTarget.style.boxShadow = `0 6px 24px ${dimension.color}50`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = `0 4px 16px ${dimension.color}40`
                  }}
                >
                  <span style={{ position: 'relative', zIndex: 1 }}>
                    {index === total - 1 ? 'See My Results ✦' : 'Continue →'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Step dots */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '24px',
        }}>
          {Array.from({ length: total }, (_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: i === index ? 1.3 : 1,
                background: i < index ? '#8B9D83' : i === index ? '#4A5D52' : '#E8E4DC',
              }}
              style={{ width: '6px', height: '6px', borderRadius: '50%' }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
