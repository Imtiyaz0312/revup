import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../../lib/useGSAP.js';
import {CTA_SECTION} from '../../../data/framework/constants.js';

// Aap image ka import path apne hisaab se theek kar lena

gsap.registerPlugin(ScrollTrigger);

// Data strictly is file ke andar rakha hai import issues se bachne ke liye


export default function CTA() {
  const sectionRef = useRef(null);
  const phoneRef = useRef(null);

  useGSAP(() => {
    // 1. Entrance Animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      }
    });

    // Content fade up
    tl.from('.cta-content', { 
      y: 40, 
      opacity: 0, 
      duration: 1, 
      ease: "power3.out" 
    })
    // Phone slide in from right and rotate into position
    .from(phoneRef.current, { 
      x: 100, 
      opacity: 0, 
      rotation: 0, // Starts straight
      duration: 1.2, 
      ease: "power3.out" 
    }, "-=0.8");
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#017851] mt-12 min-h-[700px] sm:min-h-0">
        <img
            ref={phoneRef}
            src={CTA_SECTION.image}
            alt="Revenue OS App Interface"
            className="h-auto w-[85%] max-w-[320px] left-1/2 -translate-x-1/2 sm:translate-x-10 object-contain absolute lg:right-0 bottom-0 min-[550px]:scale-125 lg:scale-100 lg:h-[120%] lg:w-auto lg:max-w-none
            "
          />
      <div className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto flex flex-col md:flex-row items-center  py-12 md:py-0 md:min-h-[400px]">
        
        {/* Left: Content Area */}
        <div className="cta-content w-full sm:w-[60%] mr-auto md:w-[55%] flex flex-col justify-center z-20 py-8">
          <h2 className="hero-title text-white mb-5 max-w-[550px] leading-[1.2]">
            {CTA_SECTION.title}
          </h2>
          <p className="body-text text-white/90 mb-8 max-w-[500px]">
            {CTA_SECTION.body}
          </p>

          {/* Premium "Pill Inside a Pill" Button */}
          <div>
            <a
              href={CTA_SECTION.cta.href}
              className="group inline-flex items-center rounded-[16px] bg-[var(--color-cta-grey)] p-[6px] transition-transform hover:-translate-y-1 shadow-lg"
            >
              {/* Inner Wrapper: Becomes green on hover */}
              <div className="flex h-full items-center rounded-[12px] transition-colors duration-400 group-hover:bg-[#00A36C]">
                
                {/* Text */}
                <span className="btn-primary-text text-white pl-5 pr-4 whitespace-nowrap">
                  {CTA_SECTION.cta.label}
                </span>

                {/* Icon Box: Rounded square by default, blends into the wrapper on hover */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#00A36C] transition-colors duration-400 group-hover:bg-transparent">
                  <svg
                    className="h-5 w-5 text-white transition-transform duration-400 group-hover:translate-x-1"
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
          
        </div>

        {/* Right: Floating Phone Image */}
        {/* <div className="w-full md:w-[45%] relative mt-12 md:mt-0 flex justify-center md:block z-30"> */}
          
        {/* </div> */}

      </div>
    </section>
  );
}