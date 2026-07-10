import React, { useState, useRef } from 'react'
import { HIDDEN_LEAKS } from '../../../data/framework/constants.js'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function HiddenLeaks() {
  const [current, setCurrent] = useState(0)
  const total = HIDDEN_LEAKS.cards.length
  const contentRef = useRef(null)

  function goTo(index) {
    if (index === current) return
    if (contentRef.current) contentRef.current.style.opacity = '0'
    setTimeout(() => {
      setCurrent(index)
      if (contentRef.current) contentRef.current.style.opacity = '1'
    }, 180)
  }

  function prev() { goTo((current - 1 + total) % total) }
  function next() { goTo((current + 1) % total) }

  const card = HIDDEN_LEAKS.cards[current]

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="section-title font-bold text-black mb-3">{HIDDEN_LEAKS.title}</h2>
          <p className="section-subtitle text-gray-500 max-w-md mx-auto">{HIDDEN_LEAKS.subtitle}</p>
        </div>

        {/* Card */}
        <div
          ref={contentRef}
          className="flex flex-col md:flex-row items-stretch rounded-2xl overflow-hidden shadow-md border border-gray-100 transition-opacity duration-200"
          style={{ minHeight: '340px' }}
        >
          {/* Left: Text */}
          <div className="w-full max-md:min-h-[320px] md:w-1/2 bg-white p-10 lg:p-14 flex flex-col justify-center gap-5">
            <div>
              <h3 className="card-title text-black text-xl mb-3">{card.title}</h3>
              <div className="w-14 h-0.5" style={{ background: 'var(--color-primary-green)' }} />
            </div>
            <p className="body-text text-gray-600">{card.body}</p>
          </div>

          {/* Right: Image */}
          <div className="w-full md:w-1/2 flex-shrink-0">
            {card.image ? (
              <img
                src={card.image}
                alt={card.title}
                className="w-full min-h-full h-[400px] object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-200" style={{ minHeight: '280px' }} />
            )}
          </div>
        </div>

        {/* Arrow Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-colors duration-200"
            style={{ background: 'var(--color-primary-green)' }}
            aria-label="Previous"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={next}
            className="w-11 h-11 rounded-full flex items-center justify-center text-white transition-colors duration-200"
            style={{ background: 'var(--color-primary-green)' }}
            aria-label="Next"
          >
            <ChevronRight />
          </button>
        </div>

      </div>
    </section>
  )
}