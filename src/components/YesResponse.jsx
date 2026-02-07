export default function YesResponse({ onDarkMode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-100 to-pink-200 flex flex-col items-center justify-center px-6 py-12 screen-enter">
      {/* Celebration text */}
      <h1 className="celebration-text font-serif text-3xl md:text-5xl font-bold text-rose-600 text-center mb-8">
        Yayyyyy, your man is happy!!!
      </h1>

      {/* GIF */}
      <div className="gif-container mb-8 animate-fade-in">
        <img
          src="/gif2.gif"
          alt="Happy celebration"
          className="rounded-2xl shadow-lg"
        />
      </div>

      {/* Hearts decoration */}
      <div className="text-4xl mb-6 animate-bounce-soft">
        💕💖💕
      </div>

      {/* Screenshot prompt */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 max-w-sm mx-auto text-center shadow-lg animate-slide-up mb-8">
        <p className="text-rose-700 font-semibold text-lg mb-2">
          📸 Screenshot this!
        </p>
        <p className="text-gray-600">
          Send it to your man so he knows you said yes!
        </p>
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={onDarkMode}
        className="group flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
        style={{ animationDelay: '1s' }}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </button>
    </div>
  )
}
