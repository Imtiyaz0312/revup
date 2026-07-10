import React, { useEffect, useRef } from "react";
// Make sure this path is correct based on your folder structure
import { OS_FRAMEWORK_CARDS } from "../../../data/framework/constants";

// Arch configuration
const CURVE_STEEPNESS = 0.00015;
const ROTATION_ANGLE = 0.012;
const SCROLL_SPEED = 1; // Increase for faster scroll, decrease for slower

export default function OsFramework() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const wrappersRef = useRef([]);
  const animationRef = useRef(null);
  const xOffset = useRef(0);

  // Clone cards multiple times to ensure a seamless infinite loop
  const originalLength = OS_FRAMEWORK_CARDS.length;
  const cards = [
    ...OS_FRAMEWORK_CARDS,
    ...OS_FRAMEWORK_CARDS,
    ...OS_FRAMEWORK_CARDS,
    ...OS_FRAMEWORK_CARDS,
  ];

  useEffect(() => {
    const updateAnimation = () => {
      if (!containerRef.current || !trackRef.current) {
        animationRef.current = requestAnimationFrame(updateAnimation);
        return;
      }

      const container = containerRef.current;
      const track = trackRef.current;
      
      // 1. Calculate Infinite Scroll Reset Point
      // Measure the width of one single set of cards (Card width + Gap)
      const firstCard = track.children[0];
      const gap = parseFloat(window.getComputedStyle(track).gap) || 20; // 20px is gap-5
      const singleCardFullWidth = firstCard.offsetWidth + gap;
      const totalSetWidth = singleCardFullWidth * originalLength;

      // Move track to the left
      xOffset.current -= SCROLL_SPEED;

      // If we've scrolled past exactly one full set of original cards, seamlessly reset
      if (Math.abs(xOffset.current) >= totalSetWidth) {
        xOffset.current += totalSetWidth;
      }

      // Apply horizontal scroll to the track
      track.style.transform = `translateX(${xOffset.current}px)`;

      // 2. Calculate the Arch Effect dynamically as they move
      const containerCenter = container.getBoundingClientRect().left + container.offsetWidth / 2;

      wrappersRef.current.forEach((wrapper) => {
        if (!wrapper) return;

        const card = wrapper.querySelector(".os-card");
        if (!card) return;

        // Get the current absolute position of the card on the screen
        const rect = wrapper.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;

        // Calculate distance from the exact center of the screen
        const distanceFromCenter = cardCenter - containerCenter;

        // Apply quadratic curve (parabola) for the arch
        const yOffset = CURVE_STEEPNESS * distanceFromCenter * distanceFromCenter;
        
        // Calculate rotation (tilts inwards towards the center)
        const angle = distanceFromCenter * ROTATION_ANGLE;

        // Apply styles
        card.style.transform = `translateY(${yOffset}px) rotate(${angle}deg)`;
      });

      animationRef.current = requestAnimationFrame(updateAnimation);
    };

    animationRef.current = requestAnimationFrame(updateAnimation);

    return () => cancelAnimationFrame(animationRef.current);
  }, [originalLength]);

  return (
    <section className="w-full overflow-hidden bg-white pt-12 md:py-36">
      
      {/* Headings from Mockup */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-16 md:mb-24">
        <h2 className="font-title section-title text-gray-900 mb-4">
          Introducing The Restaurant Revenue OS Framework
        </h2>
        <p className="font-subtitle section-subtitle 
        text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Restaurant Revenue OS is built around six connected systems. Each system solves a specific revenue challenge. Together they create a predictable growth engine.
        </p>
      </div>

      {/* Animated Arch Carousel */}
      <div ref={containerRef} className="relative w-full py-16">
        
        {/* Track holding all cards */}
        <div 
          ref={trackRef} 
          className="flex w-max items-center gap-5 will-change-transform"
        >
          {cards.map((card, index) => (
            <div
              key={`${card.title}-${index}`}
              ref={(el) => {
                wrappersRef.current[index] = el;
              }}
              className="shrink-0 p-5"
            >
              <div
                className="
                  os-card
                  flex h-[320px] w-[300px] flex-col items-center
                  rounded-xl bg-white px-6 lg:px-8 py-10 text-center
                  shadow-[0_10px_30px_rgba(0,0,0,0.08)]
                  border border-gray-50
                  transition-shadow duration-300
                  hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]
                  max-md:h-[280px] max-md:w-[260px]
                  will-change-transform
                "
              >
                {/* Serif Title */}
                <h3 className="mb-4 card-title text-gray-900">
                  {card.title}
                </h3>

                {/* Green Divider */}
                <div className="mb-6 h-[2px] w-[40px] rounded-full bg-[#8BBFA6]" />

                {/* Sans-serif Body */}
                <p className="font-body card-subtitle leading-relaxed text-gray-500">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}