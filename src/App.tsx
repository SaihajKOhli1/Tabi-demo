import { useState, useCallback } from 'react'
import { WelcomeScreen } from './screens/WelcomeScreen'
import { QuestionScreen } from './screens/QuestionScreen'
import { ResultsScreen } from './screens/ResultsScreen'
import { dimensions } from './data/dimensions'

type Screen = 'welcome' | 'question' | 'results'

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [scores, setScores] = useState<Record<string, number>>({})

  const handleStart = useCallback(() => {
    setScreen('question')
    setCurrentIndex(0)
    setScores({})
  }, [])

  const handleNext = useCallback((score: number) => {
    const dim = dimensions[currentIndex]
    const newScores = { ...scores, [dim.id]: score }
    setScores(newScores)

    if (currentIndex < dimensions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setScreen('results')
    }
  }, [currentIndex, scores])

  const handleBack = useCallback(() => {
    if (currentIndex === 0) {
      setScreen('welcome')
    } else {
      setCurrentIndex(currentIndex - 1)
    }
  }, [currentIndex])

  const handleRestart = useCallback(() => {
    setScreen('welcome')
    setCurrentIndex(0)
    setScores({})
  }, [])

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FAFAF8' }}>
      {screen === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}
      {screen === 'question' && (
        <QuestionScreen
          dimension={dimensions[currentIndex]}
          index={currentIndex}
          total={dimensions.length}
          initialValue={scores[dimensions[currentIndex].id] ?? 5}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {screen === 'results' && (
        <ResultsScreen
          scores={scores}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}
