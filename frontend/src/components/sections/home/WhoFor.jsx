import React, { useRef } from 'react'
import { WHO_FOR } from '../../../data/home/constants.js'
import { useGSAP } from '../../../lib/useGSAP.js'
import { staggerCards } from '../../../lib/animations.js'

export default function WhoFor() {
  const sectionRef = useRef(null)

  useGSAP(() => {
    staggerCards(sectionRef.current.querySelectorAll('.who-card'), {
      trigger: sectionRef.current,
    })
  }, [])

  return (
    <section ref={sectionRef} className="bg-white relative z-0">
      {/* White top area with heading */}
      <div className="pt-20 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="section-title font-bold text-black tracking-widest mb-2">{WHO_FOR.title}</h2>
        <p className="section-subtitle text-gray-500">{WHO_FOR.subtitle}</p>
      </div>

      {/* Cards row with green bottom band */}
      <div className="relative">
        {/* <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-[var(--color-primary-green)]"/> */}

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex flex-col w-[90%] mx-auto md:flex-row justify-between gap-4">
            {WHO_FOR.cards.map((card) => (
              <div
                key={card.id}
                className="who-card bg-white rounded-2xl border hover:shadow-[rgba(99,99,99,0.2)_0px_2px_8px_0px] p-4 md:p-8 flex flex-col items-center text-center opacity-0 md:min-h-[320px] md:max-w-[320px]">
                <h3 className="card-title text-black  mb-4">{card.title}</h3>
                <div className="w-10 h-px bg-gray-300 mb-6" />
                <p className="card-subtitle text-gray-600">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <img src={WHO_FOR.bgImage} alt="wave" className="absolute bottom-0 -z-10 w-full h-[200px] object-fit" />
    </section>
  )
}
