import React, { useRef } from 'react'
import { CTA_SECTION } from '../../../data/home/constants.js'
import ctaImage from '../../../assets/images/cta_full.png'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeUp } from '../../../lib/animations.js'

export default function CTA() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    fadeUp(sectionRef.current.querySelector('.cta-content'), { trigger: sectionRef.current })
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden w-[90%] lg:max-w-7xl mx-auto  rounded-[20px] my-12"
      style={{ background: `url(${ctaImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
    >
      <div className="absolute inset-0 z-0 bg-black/30 lg:opacity-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-16 lg:py-24 gap-12">
          {/* Left: Content */}
          <div className="cta-content w-full md:w-1/2" style={{ opacity: 0 }}>
            <h2 className="hero-title text-white mb-5">{CTA_SECTION.title}</h2>
            <p className="body-text text-gray-200 mb-4">{CTA_SECTION.subtitle}</p>
            <p className="body-text text-gray-200 mb-8">{CTA_SECTION.body}</p>
            <a
              href={CTA_SECTION.cta.href}
              className="group inline-flex items-center rounded-[16px] bg-[var(--color-cta-grey)] p-[6px] transition-transform hover:scale-[1.02]"
            >
              {/* Inner Wrapper: Becomes green on hover to create the "pill inside a pill" effect */}
              <div className="flex h-full items-center rounded-[12px] transition-colors duration-300 group-hover:bg-[var(--color-primary-green)]">

                {/* Text */}
                <span className="btn-primary-text text-white pl-5 pr-4 whitespace-nowrap">
                  {CTA_SECTION.cta.label}
                </span>

                {/* Icon Box: Rounded square by default, blends into the wrapper on hover */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary-green)] transition-colors duration-300 group-hover:bg-transparent">
                  <svg
                    className="h-5 w-5 text-white transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 12h14M12 5l7 7-7 7"
                    />
                  </svg>
                </div>

              </div>
            </a>
          </div>

          {/* Right: Graphic image */}
          {/* <div className="w-full md:w-1/2 flex justify-end">
            <img
              src={ctaImage}
              alt="Revenue OS network"
              className="w-full max-w-lg object-contain"
            />
          </div> */}
        </div>
      </div>
    </section>
  )
}