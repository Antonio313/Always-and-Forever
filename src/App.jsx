import { useState, useEffect, useCallback } from 'react'
import LoveLetter from './components/LoveLetter'
import ValentineQuestion from './components/ValentineQuestion'
import YesResponse from './components/YesResponse'
import DarkModeResponse from './components/DarkModeResponse'
import RejectionScreen from './components/RejectionScreen'

const SCREENS = {
  LETTER: 'LETTER',
  QUESTION: 'QUESTION',
  YES: 'YES',
  DARK: 'DARK',
  REJECTION: 'REJECTION',
}

// Preload all GIFs so they display instantly on screen transitions
function preloadGifs() {
  const gifs = ['/gif1.gif', '/gif2.gif', '/gif3.gif', '/gif4.gif']
  gifs.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.LETTER)
  const [noDodgeCount, setNoDodgeCount] = useState(0)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    preloadGifs()
  }, [])

  const transitionTo = useCallback((nextScreen) => {
    setTransitioning(true)
    // Brief fade out before switching screens
    setTimeout(() => {
      setScreen(nextScreen)
      setTransitioning(false)
    }, 300)
  }, [])

  const handleLetterDone = useCallback(() => {
    transitionTo(SCREENS.QUESTION)
  }, [transitionTo])

  const handleYes = useCallback(() => {
    transitionTo(SCREENS.YES)
  }, [transitionTo])

  const handleNo = useCallback(() => {
    if (noDodgeCount >= 4) {
      // After 5th click (0-indexed, so >= 4), go to rejection
      setNoDodgeCount(0)
      transitionTo(SCREENS.REJECTION)
    } else {
      setNoDodgeCount((prev) => prev + 1)
    }
  }, [noDodgeCount, transitionTo])

  const handleDarkMode = useCallback(() => {
    transitionTo(SCREENS.DARK)
  }, [transitionTo])

  const handleGoBack = useCallback(() => {
    setNoDodgeCount(0)
    transitionTo(SCREENS.QUESTION)
  }, [transitionTo])

  const handleBackToLetter = useCallback(() => {
    transitionTo(SCREENS.LETTER)
  }, [transitionTo])

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.LETTER:
        return <LoveLetter onDone={handleLetterDone} />
      case SCREENS.QUESTION:
        return (
          <ValentineQuestion
            onYes={handleYes}
            onNo={handleNo}
            dodgeCount={noDodgeCount}
          />
        )
      case SCREENS.YES:
        return <YesResponse onDarkMode={handleDarkMode} />
      case SCREENS.DARK:
        return <DarkModeResponse onGoBack={handleBackToLetter} />
      case SCREENS.REJECTION:
        return <RejectionScreen onGoBack={handleGoBack} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen dark-transition">
      <div
        className={`transition-opacity duration-300 ${
          transitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {renderScreen()}
      </div>
    </div>
  )
}
