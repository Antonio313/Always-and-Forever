import { useEffect, useState } from 'react'

export default function DarkModeResponse({ onGoBack }) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    // Brief delay before revealing the dark mode message
    const timer = setTimeout(() => setRevealed(true), 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-6 py-12 transition-colors duration-1000 screen-enter">
      {/* Dark mode message */}
      <h1
        className={`font-serif text-2xl md:text-4xl font-bold text-white text-center mb-8 transition-all duration-700 ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        It's not like you had a choice anyways{' '}
        <span className="text-yellow-400">LOOOOL</span>
      </h1>

      {/* GIF */}
      <div
        className={`gif-container mb-8 transition-all duration-700 delay-300 ${
          revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <img
          src="/gif3.gif"
          alt="No choice"
          className="rounded-2xl shadow-2xl shadow-pink-500/20"
        />
      </div>

      {/* Playful text */}
      <p
        className={`text-gray-400 text-center text-lg italic transition-all duration-700 delay-500 ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        You were always going to say yes because you love tf outta me 😏
      </p>

      {/* Subtle hearts in dark mode */}
      <div
        className={`mt-6 text-3xl transition-all duration-700 delay-700 ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        🖤🤍🖤
      </div>

      {/* Back to love letter */}
      <button
        onClick={onGoBack}
        className={`mt-8 px-6 py-3 bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white font-semibold rounded-full border border-white/20 transition-all duration-500 delay-1000 ${
          revealed ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Back to the love letter 💌
      </button>
    </div>
  )
}
