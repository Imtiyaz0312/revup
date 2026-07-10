import React, { useRef } from 'react'
import { INTRODUCING_SYSTEM } from '../../../data/home/constants.js'
import introImage from '../../../assets/images/introSystems.png'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeLeft, fadeRight } from '../../../lib/animations.js'

export default function IntroducingSystem() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    fadeLeft(sectionRef.current.querySelector('.intro-image'), { trigger: sectionRef.current })
    fadeRight(sectionRef.current.querySelector('.intro-content'), { trigger: sectionRef.current, delay: 0.15 })
  }, [])

  return (
    <section ref={sectionRef} className="h-[400px] md:h-[400px] lg:h-[600px] relative" style={{ background: '#f9f9f7' }}>
      <div className="max-w-9xl mx-auto px-2 sm:px-6 h-full lg:px-8 flex items-center justify-center bg--100 ">
        {/* <div className="flex flex-row items-center justify-center gap-2 md:gap-12 "> */}
        {/* Left: Monitor image */}
        {/* <div className="intro-image " style={{ opacity: 0 }}>
            <img
              src={introImage}
              alt="Revenue OS System Monitor"
              className="w-[80px] h-[400px] object-fit"
            />
          </div> */}
        <img src={introImage} alt="Ellipse" className='hidden sm:block absolute w-full lg:w-[80%] md:h-[400px] lg:h-full top-1/2 -translate-y-[50%] left-1/2 -translate-x-[50%] max-w-[1000px]' />

        {/* Right: Content */}
        <div className="intro-content w-full sm:w-[460px] ml-8 pb-6" style={{ opacity: 0 }}>
          <h2 className="section-title font-bold text-black tracking-widest mb-6">
            {INTRODUCING_SYSTEM.title}
          </h2>
          <div className="border-l-4 pl-5 mb-6" style={{ borderColor: 'var(--color-primary-green)' }}>
            <p className="font-semibold text-gray-700 mb-3 text-xs lg:text-sm">{INTRODUCING_SYSTEM.subtitle}</p>
            <p className="text-gray-600 text-xs lg:text-sm">{INTRODUCING_SYSTEM.body}</p>
          </div>
          <a
            href={INTRODUCING_SYSTEM.cta.href}
            className="font-semibold hover:underline text-xs lg:text-sm"
            style={{ color: 'var(--color-label-green)' }}
          >
            {INTRODUCING_SYSTEM.cta.label}
          </a>
          {/* </div> */}
        </div>
      </div>
    </section>
  )
}
