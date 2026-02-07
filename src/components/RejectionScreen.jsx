import { useState, useEffect } from 'react'

export default function RejectionScreen({ onGoBack }) {
  const [phase, setPhase] = useState('fading') // 'fading' | 'message'

  useEffect(() => {
    // After fade-to-black completes, show the message
    const timer = setTimeout(() => setPhase('message'), 2800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background that was showing before */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100" />

      {/* Fade-to-black overlay */}
      <div className="absolute inset-0 fade-to-black z-10" />

      {/* Content (shows after fade) */}
      {phase === 'message' && (
        <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-black">
          {/* Dramatic message */}
          <h1 className="dramatic-text font-serif text-2xl md:text-4xl font-bold text-red-500 text-center mb-8 uppercase tracking-wide px-4">
            YOU MUST NOT LOVE YOUR MAN, BATTYGYAL!!!!!!!!
          </h1>

          {/* GIF */}
          <div className="gif-container mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '1.5s' }}>
            <img
              src="/gif4.gif"
              alt="Disappointed"
              className="rounded-2xl shadow-2xl shadow-red-500/20"
            />
          </div>

          {/* Go back button */}
          <button
            onClick={onGoBack}
            className="opacity-0 animate-fade-in mt-6 px-8 py-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            style={{ animationDelay: '2.5s' }}
          >
            Go back and fix your mistake!!!
          </button>
        </div>
      )}
    </div>
  )
}
