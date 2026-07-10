import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "../../../lib/useGSAP";
import heroVideo from "../../../assets/videos/systemHeroVId.mp4";
import useIsMobile from "../../../lib/useIsMobile";

export default function SystemHero() {
    const sectionRef = useRef(null);
    const isMobile = useIsMobile(550);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from(".hero-overlay", {
            opacity: 0,
            duration: 1,
            ease: "power2.out",
        })
            .from(
                ".hero-title",
                {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                },
                "-=0.4"
            )
            .from(
                ".hero-subtitle",
                {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                },
                "-=0.5"
            );
    }, []);

    return (
        <section className="bg-white pt-20">
            <div className="max-w-[1400px] mx-auto px-4">
                <div
                    ref={sectionRef}
                    className="relative overflow-hidden rounded-[42px] h-[550px] md:h-[600px]"
                >
                    {/* Video */}
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 h-full w-full object-fill scale-105"
                    >
                        <source src={heroVideo} type="video/mp4" />
                    </video>

                    {/* Dark Overlay */}
                    {/* <div className="hero-overlay absolute inset-0 bg-black/45" /> */}

                    {/* Content */}
                    <div className={`absolute ${isMobile ? 'bottom-2 left-4 mx-4' : 'bottom-16 md:bottom-20 lg:bottom-16 mx-4 md:mx-8'}  z-20 max-w-[90%] lg:max-w-[80vw]`}>
                        <h1 className="hero-title text-white">
                            Build The Systems That Drive Restaurant Growth
                        </h1>

                        <p className="hero-subtitle my-4 md:my-4 text-white/90 max-w-[90%]">
                            Increase repeat customers, reviews, bookings, and revenue with
                            proven revenue systems designed to create predictable, long-term
                            growth.
                        </p>
                    </div>

                    {/* Bottom Right White Section */}
                    <div className={`absolute ${isMobile ? 'hidden' : 'block'} bottom-0 right-0 z-10`}>
                        <div className="relative bg-white w-[50vw] h-[80px]  lg:h-[100px]  rounded-l-[40px] md:rounded-l-[50px] translate-x-1 translate-y-1 z-20  " />

                        {/* Left Curve */}
                        <div className="absolute left-[-30px] bottom-0 w-[30px] h-[40px] sm:left-[-39px] sm:w-[40px] sm:h-[44px] bg-transparent rounded-br-full shadow-[20px_20px_0_20px_white] translate-x-1" />

                        {/* Top Curve */}
                        <div className="absolute top-[-40px] right-0 w-[40px] h-[40px] sm:top-[-60px] sm:w-[60px] sm:h-[60px] bg-transparent rounded-br-full shadow-[20px_20px_0_20px_white] translate-x- translate-y-1 " />
                    </div>
                </div>
            </div>
        </section>
    );
}
