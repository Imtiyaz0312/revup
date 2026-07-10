import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { HERO } from '../../../data/home/constants.js'
import heroImage from '../../../assets/images/heroImg.jpg'
import heroVideo from '../../../assets/videos/heroVid.mp4'

export default function Hero() {
  const sectionRef = useRef(null)
  const floatingCardRef = useRef(null)
  const contentCardRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out', delay: 0.3 }
      )
      gsap.fromTo(
        floatingCardRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.6 }
      )
      gsap.fromTo(
        contentCardRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.8 }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-visible"
      style={{ opacity: 0, paddingTop: '64px' }}
    >
      {/* Hero Background Video */}
      <div className="relative w-full h-[420px] md:h-[720px]">
        <video autoPlay muted loop playsInline
          src={heroVideo}
          type="video/mp4"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className='absolute top-1/2 left-[10%] md:left-[20%] -translate-x-[10%] md:-translate-x-[20%] -translate-y-1/2 text-white flex flex-col items-start gap-8 z-10'>
          <h1 className='hero-title w-full px-4 md:px-0'>Your Restaurant Doesn't Have A Customer Problem.</h1>
          <p className='w-full px-4 md:px-0 hero-subtitle'>It Has A Repeat Customer Problem.</p>
        </div>
        {/* Dark overlay */}
        <div className="absolute inset-0 z-0 bg-black/60" />
      </div>

      {/* Floating composite — overlaps hero bottom */}
      <div className="relative max-w-7xl mx-auto px-8 sm:px-6 lg:px-8">
        <div
          className="relative flex flex-col md:flex-row items-stretch gap-0 -mt-20 md:-mt-[180px] "
        >
          {/* Left: Floating image card */}
          <div
            ref={floatingCardRef}
            className="w-full md:w-5/12 flex-shrink-0"
            style={{ opacity: 0 }}
          >
            <img
              src={heroImage}
              alt="Restaurant POS system"
              className="w-full h-full object-cover rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
              style={{ minHeight: '280px', maxHeight: '350px' }}
            />
          </div>

          {/* Right: Content card */}
          <div
            ref={contentCardRef}
            className="w-full md:w-7/12 bg-white rounded-b-xl md:rounded-r-xl md:rounded-bl-none shadow-2xl p-8 flex flex-col justify-center"
            style={{ opacity: 0 }}
          >
            <span
              className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5 w-fit"
              style={{ background: '#e6f4ee', color: 'var(--color-primary-green)' }}
            >
              {HERO.purposeLabel}
            </span>
            <p className="hero-quote text-gray-800 mb-6">{HERO.quote}</p>
            <p className="body-text text-gray-500 mb-7">{HERO.subtext}</p>
            <a
              href={HERO.cta.href}
              className="btn-primary-text inline-block bg-cta-grey text-white px-6 py-3 rounded-full w-fit hover:bg-black transition-colors duration-200"
            >
              {HERO.cta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom spacer so next section doesn't overlap */}
      <div className="h-16 md:h-20" />
    </section>
  )
}
