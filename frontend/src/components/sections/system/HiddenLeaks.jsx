import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../../../lib/useGSAP.js';

gsap.registerPlugin(ScrollTrigger);

const LEAKS_DATA = [
  {
    id: 1,
    icon: (
      <svg
  className="w-7 h-7"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="1.5"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
  <circle cx="10" cy="7" r="4" />
  <path d="M20 8v6" />
  <path d="M23 11h-6" />
</svg>
    ),
    text: "Customers visit but never return — no follow-up system in place"
  },
  {
    id: 2,
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    text: "Satisfied guests leave without reviews — missed trust and credibility"
  },
  {
    id: 3,
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
    text: "Loyal customers are never rewarded — no recognition system exists"
  },
  {
    id: 4,
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h6l-6 8h6" />
        <path d="M14 4h6l-6 8h6" />
      </svg>
    ),
    text: "Inactive customers are never reactivated — revenue sitting idle"
  },
  {
    id: 5,
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    text: "Booking opportunities are missed — friction drives customers elsewhere"
  },
  {
    id: 6,
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      </svg>
    ),
    text: "Customer data goes uncaptured — no database, no future marketing"
  }
];

export default function HiddenLeaks() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // 1. Left side animation (Text and Quote)
    // Using gsap.to() for bullet-proof rendering
    gsap.to('.leak-text-anim', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    });

    // 2. Right side animation (Cards list)
    gsap.to('.leak-card-anim', {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
      },
      x: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1, 
      ease: 'power2.out',
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* ========================================================
              LEFT COLUMN: Headings and Quote
              ======================================================== */}
          <div className="flex flex-col">
            {/* Initial state: opacity-0 and translate-y-8 */}
            <h2 className="leak-text-anim opacity-0 translate-y-8 font-title section-title text-black mb-6 leading-[1.2]">
              Every Restaurant Has Revenue Leaks.<br />
              Systems Close Them.
            </h2>
            
            <p className="leak-text-anim opacity-0 translate-y-8 font-title section-subtitle text-gray-800 leading-[1.7] mb-8">
              Most restaurants lose revenue in places they cannot see. The result is lost revenue every single day — and most owners never realise where it's actually coming from.
            </p>

            <div className="leak-text-anim opacity-0 translate-y-8 bg-[#EAF1EC] border-l-4 border-[#017851] p-6 lg:p-8 rounded-r-lg">
              <p className="font-body hero-quote text-gray-500 leading-relaxed font-medium">
                "Revenue Systems are designed to identify and close these gaps, turning disconnected customer interactions into a structured growth engine."
              </p>
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: The 6 Cards
              ======================================================== */}
          <div className="flex flex-col gap-4">
            {LEAKS_DATA.map((item) => (
              <div 
                key={item.id}
                // Initial state: opacity-0 and translate-x-8 (moved slightly to right)
                className="leak-card-anim opacity-0 translate-x-8 group flex items-center gap-5 lg:gap-6 p-4 lg:p-5 bg-white border border-gray-200 rounded-xl transition-all duration-300 hover:shadow-[0_15px_40px_-10px_rgba(132,176,158,0.5)] hover:border-[#84B09E]/30 cursor-default"
              >
                {/* Icon Container */}
                <div className="flex-shrink-0 text-gray-800 transition-transform duration-300 group-hover:scale-105">
                  {item.icon}
                </div>

                {/* Text Content */}
                <p className="font-title body-text text-gray-800 leading-snug">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}