import React, { useRef } from 'react'
import { WHY_AGENCIES_FAIL } from '../../../data/home/constants.js'
import agenciesImage from '../../../assets/images/reasons.jpg'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeLeft, fadeRight } from '../../../lib/animations.js'

export default function WhyAgenciesFail() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    fadeLeft(sectionRef.current.querySelector('.agencies-text'), { trigger: sectionRef.current })
    fadeRight(sectionRef.current.querySelector('.agencies-visual'), { trigger: sectionRef.current, delay: 0.1 })
  }, [])

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="agencies-text w-full md:w-5/12" style={{ opacity: 0 }}>
            <h2 className="section-title font-bold text-black mb-6">
              {WHY_AGENCIES_FAIL.title}
            </h2>
            {WHY_AGENCIES_FAIL.paragraphs.map((para, i) => (
              <p key={i} className="body-text text-gray-600 mb-5">
                {para}
              </p>
            ))}
          </div>

          {/* Right: Visual + Callout */}
          <div className="agencies-visual w-full md:w-7/12 relative" style={{ opacity: 0 }}>
            {/* Main image */}
            <img
              src={agenciesImage}
              alt="Revenue that compounds"
              className=" mx-auto rounded-2xl object-fit w-full min-[440px]:w-[80%] max-h-[360px] min-[440px]:max-h-[400px] "
            />

            {/* Callout card overlapping bottom */}
            <div
              className="bg-white rounded-2xl shadow-xl w-[90%] min-[440px]:w-[70%] mx-auto p-8 relative -mt-20 md:-mt-32"
              style={{ zIndex: 10 }}
            >
              <h3 className="card-title text-black font-semibold mb-2">
                {WHY_AGENCIES_FAIL.calloutCard.title}
              </h3>
              <p className="body-text text-gray-600 ">
                {WHY_AGENCIES_FAIL.calloutCard.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}