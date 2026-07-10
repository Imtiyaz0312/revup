import React, { useRef } from 'react'
import { useGSAP } from '../../../lib/useGSAP'
import { fadeUp, fadeLeft, fadeRight } from '../../../lib/animations'
import { NINE_SYSTEMS } from '../../../data/system/constants'
import useIsMobile from '../../../lib/useIsMobile'
import gsap from 'gsap/all'

export default function NineSystems() {
  const sectionRef = useRef(null)
  const isMobile = useIsMobile(746)

  // useGSAP(() => {
  //   NINE_SYSTEMS.systems.forEach((_, i) => {
  //     const row = sectionRef.current?.querySelector(`[data-system-row="${i}"]`)
  //     if (!row) return

  //     const textSide = row.querySelector('[data-text]')
  //     const imgSide = row.querySelector('[data-img]')

  //     const isLeft = NINE_SYSTEMS.systems[i].imagePosition === 'left'

  //     if (textSide) {
  //       isLeft
  //         ? fadeRight([textSide], { scrollTrigger: { trigger: row, start: 'top 80%' } })
  //         : fadeLeft([textSide], { scrollTrigger: { trigger: row, start: 'top 80%' } })
  //     }
  //     if (imgSide) {
  //       isLeft
  //         ? fadeLeft([imgSide], { scrollTrigger: { trigger: row, start: 'top 80%' } })
  //         : fadeRight([imgSide], { scrollTrigger: { trigger: row, start: 'top 80%' } })
  //     }
  //   })
  // }, { scope: sectionRef })
  useGSAP(() => {
  NINE_SYSTEMS.systems.forEach((system, i) => {
    const row = sectionRef.current?.querySelector(
      `[data-system-row="${i}"]`
    )

    if (!row) return

    const textSide = row.querySelector('[data-text]')
    const imgSide = row.querySelector('[data-img]')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: row,
        start: 'top 75%',
        once: true,
      },
    })

    if (system.imagePosition === 'left') {
      tl.from(imgSide, {
        x: -100,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      }).from(
        textSide,
        {
          x: 100,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
        },
        '-=0.55'
      )
    } else {
      tl.from(textSide, {
        x: -100,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      }).from(
        imgSide,
        {
          x: 100,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
        },
        '-=0.55'
      )
    }
  })
}, { scope: sectionRef })

  return (
    <section ref={sectionRef} className="py-16 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <h2 className="section-title text-black font-bold mb-4">
            {NINE_SYSTEMS.title}
          </h2>
          <p className="section-subtitle text-gray-500">
            {NINE_SYSTEMS.subtitle}
          </p>
        </div>

        {/* ── System Rows ── */}
        <div className="flex flex-col gap-16 lg:gap-32">
          {NINE_SYSTEMS.systems.map((system, i) => {
            const isImageLeft = system.imagePosition === 'left'

            const TextBlock = (
              <div
                data-text
                className="flex flex-col justify-center gap-5 w-full lg:w-1/2"
              >
                {/* Label pill */}
                <span
                  className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                  style={{
                    background: 'rgba(1,120,81,0.10)',
                    color: 'var(--color-primary-green)',
                  }}
                >
                  {system.label}
                </span>

                {/* Title */}
                <h3 className="card-title text-black leading-tight">
                  {system.title}
                </h3>

                {/* Italic subtitle */}
                <p className="card-subtitle text-gray-500 italic -mt-1">
                  {system.subtitle}
                </p>

                {/* Divider */}
                <div
                  className="w-12 h-0.5"
                  style={{ background: 'var(--color-primary-green)' }}
                />

                {/* Body */}
                <p className="body-text text-gray-600 leading-relaxed">
                  {system.body}
                </p>

                {/* Bullet list */}
                <ul className="flex flex-col gap-2 mt-1">
                  {system.bullets.map((point, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span
                        className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--color-primary-green)' }}
                      />
                      <span className="body-small text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )

            const ImageBlock = (
              <div
                data-img
                className="w-full lg:w-1/3 flex items-center justify-center"
              >
                {system.image ? (
                  <img
                    src={system.image}
                    alt={system.imageAlt}
                    className="max-w-md lg:max-w-full object-contain drop-shadow-xl"
                    loading="lazy"
                    width={isMobile ? system.mobileWidth : system.width}
                  />
                ) : (
                  <div
                    className="w-full rounded-2xl bg-gray-100"
                    style={{ minHeight: '320px' }}
                  />
                )}
              </div>
            )

            return (
              <div
                key={system.id}
                data-system-row={i}
                className={`flex ${isMobile ? 'flex-col gap-12' : 'flex-row gap-10 lg:gap-56'} items-center ${
                  isImageLeft ? 'flex-row-reverse' : ''
                }`}
              >
                {TextBlock}
                {ImageBlock}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
