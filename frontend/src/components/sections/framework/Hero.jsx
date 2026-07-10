import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { FRAMEWORK_HERO } from '../../../data/framework/constants.js'

export default function Hero() {
    const leftRef = useRef(null)
    const rightRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                leftRef.current.children,
                { opacity: 0, y: 32 },
                { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
            )
            gsap.fromTo(
                rightRef.current,
                { opacity: 0, x: 40 },
                { opacity: 1, x: 0, duration: 1, ease: 'power3.out', delay: 0.3 }
            )
        })
        return () => ctx.revert()
    }, [])

    return (
        <section className="w-full min-h-screen flex items-center pt-16 overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 py-12 lg:py-0 lg:min-h-[calc(100vh-64px)]">

                    {/* ── Left Content ── */}
                    <div
                        ref={leftRef}
                        className="w-full lg:w-[50%] flex flex-col items-center lg:items-start text-center lg:text-left gap-6"
                    >
                        {/* Title */}
                        <h1 className="hero-title font-bold text-black max-w-lg">
                            {FRAMEWORK_HERO.title}
                        </h1>

                        {/* Subtitle */}
                        <p className="body-text text-gray-500 max-w-md">
                            {FRAMEWORK_HERO.subtitle}
                        </p>

                        {/* CTA */}
                        <a
                            href={FRAMEWORK_HERO.cta.href}
                            className="group inline-flex items-center rounded-[16px] bg-[var(--color-cta-grey)] p-[6px] transition-transform hover:scale-[1.02]"
                        >
                            <div className="flex h-full items-center rounded-[12px] transition-colors duration-300 group-hover:bg-[var(--color-primary-green)]">
                                <span className="btn-primary-text text-white pl-5 pr-4 whitespace-nowrap">
                                    {FRAMEWORK_HERO.cta.label}
                                </span>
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

                        {/* Stats */}
                        <div className="flex items-stretch gap-0 divide-x divide-gray-300 mt-2">
                            {FRAMEWORK_HERO.stats.map((stat, i) => (
                                <div
                                    key={i}
                                    className="flex flex-col gap-0.5 px-6 first:pl-0"
                                >
                                    <span
                                        className="font-bold text-black"
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', lineHeight: 1 }}
                                    >
                                        {stat.value}
                                    </span>
                                    <span className="body-small text-gray-500">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Right: Video ── */}
                    <div
                        ref={rightRef}
                        className=" "
                        style={{ opacity: 0 }}
                    >
                        <div className="w-[350px] lg:w-[400px] rounded-2xl overflow-hidden h-[600px] lg:h-[640px]">
                            <video
                                src={FRAMEWORK_HERO.heroVideo}
                                aria-label="heroVideo"
                                className="w-full h-full bg-red-300 object-cover"
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="metadata"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}