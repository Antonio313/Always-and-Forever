import { useEffect, useRef, useState } from 'react'

const paragraphs = [
  `My dearest love,`,

  `There are moments in life when words fail to capture the depth of what the heart feels, but for you, I'll try my best because you deserve to know just how profoundly you have changed my world.`,

  `From the very first moment you walked into my life that movie night after work, something shifted. The air felt different, the days felt fuller, and my heart — my stubborn, guarded heart — opened itself up in ways I never thought possible. You didn't just enter my world, you became the center of it.`,

  `I absolutely adore you. Not just the way you smile, or the sound of your laugh (though those could carry me through a lifetime), but the way you love me. Fiercely, gently (sometimes lol), and unapologetically. The way you look at me and somehow see the best version of who I could ever be makes me want to be that man — every single day.`,

  `I think about our future constantly. I think about the day I get to stand across from you, look into your eyes, and promise you everything and forever, because that's what you are to me. Everything and Forever. I want to tie this knot so tight that nothing in this world could ever undo it, and what God puts together, let no man put asunder. I want to build a life with you, brick by brick, memory by memory, until we're old and grey and still laughing at each other's (your) terrible jokes.`,

  `And when I hold you — when I pull you close and feel your heartbeat against mine — time stops. When I kiss you, it's with a passion that I can only describe as an "intense fellowship" of two souls who were always meant to find each other. Every embrace, every kiss, every quiet moment we share is a reminder that I am exactly where I belong.`,

  `You are my peace in the chaos, my joy in the ordinary, and my reason in everything. I love you more than yesterday, and somehow, I'll find a way to love you even more tomorrow.`,

  `Always and forever yours,`,

  'Your Future Husband'
]

export default function LoveLetter({ onDone }) {
  const [visibleParagraphs, setVisibleParagraphs] = useState(new Set())
  const paragraphRefs = useRef([])
  const containerRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)
            setVisibleParagraphs((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.2 }
    )

    paragraphRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100"
    >
      {/* Letter content */}
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-20">
        {/* Decorative header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="text-4xl md:text-5xl mb-4">💌</div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-rose-800 italic">
            A Letter For You
          </h1>
          <div className="mt-4 w-24 h-0.5 bg-rose-300 mx-auto"></div>
        </div>

        {/* Letter paragraphs */}
        <div className="space-y-6">
          {paragraphs.map((text, index) => (
            <p
              key={index}
              ref={(el) => (paragraphRefs.current[index] = el)}
              data-index={index}
              className={`letter-text text-gray-800 transition-all duration-700 ${
                visibleParagraphs.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-6'
              } ${index === 0 || index === paragraphs.length - 1 ? 'font-semibold italic text-rose-700' : ''}`}
            >
              {text}
            </p>
          ))}
        </div>

        {/* Continue button */}
        <div className="mt-16 text-center animate-fade-in-slow">
          <button
            onClick={onDone}
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow text-lg"
          >
            Continue
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>

          {/* Scroll hint */}
          <div className="mt-8 text-rose-400 text-sm chevron-bounce">
            <svg
              className="w-6 h-6 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
