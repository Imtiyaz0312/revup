import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { REVENUE_MULTIPLIERS } from '../../../data/home/constants.js'

export default function RevenueMultipliers() {
  const trackRef = useRef(null)
  const tweenRef = useRef(null)
  const isPausedRef = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const cards = Array.from(track.children)
    const totalCards = cards.length
    const cardW = cards[0].offsetWidth + 24 // width + gap
    const totalW = cardW * (totalCards / 2) // half since duplicated

    tweenRef.current = gsap.to(track, {
      x: `-=${totalW}`,
      duration: totalCards * 3.5,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalW),
      },
    })

    return () => {
      if (tweenRef.current) tweenRef.current.kill()
    }
  }, [])

  function handleMouseEnter() {
    if (tweenRef.current) tweenRef.current.pause()
  }

  function handleMouseLeave() {
    if (tweenRef.current) tweenRef.current.resume()
  }

  // Duplicate items for seamless loop
  const allItems = [...REVENUE_MULTIPLIERS.items, ...REVENUE_MULTIPLIERS.items]

  return (
    <section className="py-16 lg:py-20" style={{ background: 'var(--color-primary-green)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <p className="section-title font-bold text-white mb-1">{REVENUE_MULTIPLIERS.sectionLabel}</p>
        <p className="section-subtitle text-green-200">{REVENUE_MULTIPLIERS.subtitle}</p>
      </div>

      {/* Infinite Track */}
      <div
        className="overflow-hidden"

      >
        <div
          ref={trackRef}
          className="flex gap-6 px-4"
          style={{ width: 'max-content' }}
        >
          {allItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex-shrink-0 flex flex-col w-[200px] md:w-[220px] lg:w-[240px]"

            >
              {/* Card image area */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ aspectRatio: "9/16", background: '#1a5c3e' }}
              >
                <video
                  autoPlay muted loop playsInline
                  src={item.videoSrc}
                  type="video/mp4"
                  alt={item.title}
                  className="w-full h-full object-cover aspect-9/16"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                />
              </div>
              {/* Card info */}
              <div className="mt-3">
                <h3 className="card-title text-white font-semibold">{item.title}</h3>
                <p className="body-small text-green-200 mt-1">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
