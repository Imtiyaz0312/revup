import React, { useRef } from 'react'
import { LOYALTY } from '../../../data/framework/constants.js'
import loyaltyImg from '../../../assets/images/loyalty_preview.jpeg'
import { useGSAP } from '../../../lib/useGSAP.js'
import { fadeUp } from '../../../lib/animations.js'

export default function Loyalty() {
    const sectionRef = useRef(null)

    useGSAP(() => {
        fadeUp(sectionRef.current.querySelectorAll('.loyalty-card'), {
            trigger: sectionRef.current,
            stagger: 0.12,
        })
    }, [])

    const [card1, card2, card3] = LOYALTY.cards

    return (
        <section ref={sectionRef} className="py-20 lg:py-28 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header — left aligned */}
                <div className="mb-12 max-w-lg">
                    <h2 className="section-title font-bold text-black mb-3">{LOYALTY.title}</h2>
                    <p className="body-text text-gray-500">{LOYALTY.subtitle}</p>
                </div>

                {/* Grid: left tall card + right column */}
<div className="flex flex-col gap-5">

    {/* Cards */}
    <div className="flex flex-wrap gap-5">

        {LOYALTY.cards.map((card) => (
            <div
                key={card.id}
                className={`
                    loyalty-card
                    relative
                    overflow-hidden
                    rounded-2xl
                    flex
                    flex-col
                    justify-end

                    w-full

                    md:w-[calc(50%-10px)]

                    ${card.size === 'small'
                        ? 'lg:flex-1'
                        : 'lg:flex-1'
                    }

                    h-[600px]
                    lg:h-[500px]
                `}
                style={{ opacity: 0 }}
            >
                <video
                    src={card.video}
                    aria-label="loyaltyVideo"
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={loyaltyImg}
                />

                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(to top, rgba(0,0,0,.72) 40%, transparent 75%)',
                    }}
                />

                <div className="relative z-10 p-6">
                    <h3 className="card-title text-white font-semibold mb-3">
                        {card.title}
                    </h3>

                    <p className="body-small text-gray-200">
                        {card.body}
                    </p>
                </div>
            </div>
        ))}

        {/* Quote Card - Tablet Only */}
        <div
            className="
                loyalty-card
                hidden
                md:flex
                lg:hidden

                w-[calc(50%-10px)]
                h-[420px]

                rounded-2xl
                items-center
                justify-center

                px-8
                text-center
            "
            style={{
                opacity: 0,
                background: 'var(--color-primary-green)',
            }}
        >
            <p className="section-subtitle text-white italic">
                {LOYALTY.quote}
            </p>
        </div>

    </div>

    {/* Desktop Quote */}
    <div
        className="
            loyalty-card
            hidden
            lg:flex

            rounded-2xl
            items-center
            justify-center

            px-10
            py-10

            text-center
        "
        style={{
            opacity: 0,
            background: 'var(--color-primary-green)',
        }}
    >
        <p className="section-subtitle text-white italic max-w-5xl">
            {LOYALTY.quote}
        </p>
    </div>

    {/* Mobile Quote */}
    <div
        className="
            loyalty-card
            flex
            md:hidden

            rounded-2xl
            items-center
            justify-center

            px-8
            py-8

            text-center
        "
        style={{
            opacity: 0,
            background: 'var(--color-primary-green)',
        }}
    >
        <p className="section-subtitle text-white italic">
            {LOYALTY.quote}
        </p>
    </div>

</div>

            </div>
        </section>
    )
}