import React, {useRef, useState} from "react";
import {HARSH_REALITY} from "../../../data/home/constants.js";
import harshImage from "../../../assets/images/harshRealityImg.jpg";
import {useGSAP} from "../../../lib/useGSAP.js";
import {fadeLeft} from "../../../lib/animations.js";
import { ArrowLeft, ArrowRight } from "lucide-react";
// Note: paths relative from src/components/sections/home/ -> ../../../ = src/

export default function HarshReality() {
	const sectionRef = useRef(null);
	const railRef = useRef(null);
	const [currentIndex, setCurrentIndex] = useState(0);
	const cardWidth = 280; // px per card + gap

	useGSAP(() => {
		fadeLeft(sectionRef.current.querySelector(".harsh-image"), {
			trigger: sectionRef.current,
		});
	}, []);

	function scrollTo(index) {
		const clamped = Math.max(
			0,
			Math.min(index, HARSH_REALITY.cards.length - 1),
		);
		setCurrentIndex(clamped);
		if (railRef.current) {
			railRef.current.scrollBy({
				left: (clamped - currentIndex) * (cardWidth + 24),
				behavior: "smooth",
			});
		}
	}

	return (
		<section
			ref={sectionRef}
			className="py-16 lg:py-20 bg-white"
		>
			<div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="mb-10">
					<h2 className="section-title font-bold text-black mb-2">
						{HARSH_REALITY.title}
					</h2>
					<p className="section-subtitle text-gray-600 max-w-xl">
						{HARSH_REALITY.subtitle}
					</p>
				</div>

				{/* Layout: image left, card rail right */}
				{/* CHANGED: items-start to items-center to vertically center the cards with the image */}
				<div className="flex flex-col sm:flex-row gap-8 lg:gap-8 items-center mx-4">
					{/* Left Image */}
					<div
						className="harsh-image w-full sm:w-5/12 lg:w-4/12 xl:w-3/12 flex-shrink-0"
						style={{opacity: 0}}
					>
						<img
							src={harshImage}
							alt="Chef at work"
							className="w-full h-full object-cover rounded-xl shadow-lg"
							style={{maxHeight: "480px", minHeight: "320px"}}
						/>
					</div>

					{/* Right: Card Rail */}
					{/* CHANGED: Removed 'mt-8' so it centers perfectly next to the image */}
					<div className="w-full sm:w-7/12 lg:w-8/12 xl:w-9/12 flex flex-col justify-center">
						{/* Scrollable card rail */}
						<div
							ref={railRef}
							className="flex gap-6 overflow-x-auto sm:my-auto pb-4 scroll-smooth"
							style={{scrollbarWidth: "none", msOverflowStyle: "none"}}
						>
							{HARSH_REALITY.cards.map((card) => (
								<div
									key={card.id}
									className="flex-shrink-0 bg-white border border-gray-200 rounded-xl  px-6 py-8 flex flex-col items-center gap-4 min-w-fit shadow-sm hover:shadow-md transition-shadow md:min-h-[280px]"
									style={{width: `${cardWidth}px`}}
								>
									<h3 className="card-title text-nowrap text-black">{card.title}</h3>
									<div className="w-10 h-px bg-gray-300" />
									<p className="card-subtitle max-w-[250px] text-gray-600 text-center">
										{card.body}
									</p>
								</div>
							))}
						</div>

						{/* Arrow Controls */}
						<div className="flex flex-col md:flex-row items-center order-2 md:order-1 justify-between gap-3 mt-6">
							{/* Quote */}
							<p className="hero-quote text-gray-600 mt-6 px-4 order-1">
								{HARSH_REALITY.quote}
							</p>
							<div className="flex items-center gap-3 md:mt-6 justify-end md:w-[20%] md:order-2">
								<button
									onClick={() => scrollTo(0)}
									disabled={currentIndex === 0}
									className="w-8 h-8 rounded-full border-2 border-[var(--color-primary-green)] flex items-center justify-center text-[var(--color-primary-green)] hover:bg-[var(--color-primary-green)] hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
									aria-label="Previous"
								>
									<ArrowLeft width={18} height={18}/>
								</button>
								<button
									onClick={() => scrollTo(HARSH_REALITY.cards.length - 1)}
									disabled={currentIndex >= HARSH_REALITY.cards.length - 1}
									className="w-8 h-8 rounded-full bg-[var(--color-primary-green)] flex items-center justify-center text-white hover:opacity-90 transition-opacity duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
									aria-label="Next"
								>
									<ArrowRight width={18} height={18} />
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
