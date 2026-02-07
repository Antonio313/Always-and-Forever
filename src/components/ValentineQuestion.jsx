import { useState, useCallback, useRef, useEffect } from 'react'

export default function ValentineQuestion({ onYes, onNo, dodgeCount }) {
  const [noPosition, setNoPosition] = useState(null)
  const containerRef = useRef(null)

  // Reset no button position when dodge count resets (coming back from rejection)
  useEffect(() => {
    if (dodgeCount === 0) {
      setNoPosition(null)
    }
  }, [dodgeCount])

  const handleNoClick = useCallback(() => {
    // Calculate new random position within viewport
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    const buttonWidth = 120
    const buttonHeight = 52

    // Keep button within safe bounds (with padding for edges)
    const padding = 20
    const maxX = viewportWidth - buttonWidth - padding
    const maxY = viewportHeight - buttonHeight - padding

    const newX = padding + Math.random() * (maxX - padding)
    const newY = padding + Math.random() * (maxY - padding)

    setNoPosition({ x: newX, y: newY })
    onNo()
  }, [onNo])

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 flex flex-col items-center justify-center px-6 py-12 screen-enter relative overflow-hidden"
    >
      {/* GIF */}
      <div className="gif-container mb-8 animate-fade-in">
        <img
          src="/gif1.gif"
          alt="Valentine"
          className="rounded-2xl shadow-lg"
        />
      </div>

      {/* Question */}
      <h2 className="font-serif text-2xl md:text-3xl text-center text-rose-800 font-bold mb-10 animate-fade-in-up px-4">
        ...With that in mind, will you be my Valentine?
      </h2>

      {/* Buttons */}
      <div className="flex gap-6 items-center animate-slide-up">
        {/* Yes button - always in place, styled attractively */}
        <button
          onClick={onYes}
          className="px-10 py-4 bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse-glow min-w-[140px]"
        >
          Yes!
        </button>

        {/* No button - dodges on click */}
        {noPosition === null ? (
          <button
            onClick={handleNoClick}
            className="px-10 py-4 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-600 font-semibold text-xl rounded-full shadow transition-all duration-200 min-w-[120px]"
          >
            No
          </button>
        ) : null}
      </div>

      {/* Dodging No button (fixed position when dodging) */}
      {noPosition !== null && (
        <button
          onClick={handleNoClick}
          className="dodge-button fixed px-10 py-4 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-600 font-semibold text-xl rounded-full shadow z-50 min-w-[120px]"
          style={{
            left: `${noPosition.x}px`,
            top: `${noPosition.y}px`,
          }}
        >
          No
        </button>
      )}

      {/* Dodge count hint (subtle) */}
      {dodgeCount > 0 && dodgeCount < 5 && (
        <p className="mt-6 text-rose-400 text-sm italic animate-fade-in">
          {dodgeCount === 1 && "Woah there lol. Seems you accidentally pressed the wrong button. Let me give you another chance..."}
          {dodgeCount === 2 && "Look at that, you did it again..."}
          {dodgeCount === 3 && "Girl, wtf are you doing??..."}
          {dodgeCount === 4 && "Why yah test mi faith???..."}
        </p>
      )}
    </div>
  )
}
