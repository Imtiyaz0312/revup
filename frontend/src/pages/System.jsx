import CTA from "../components/sections/home/CTA";
import Hero from "../components/sections/system/Hero";
import HiddenLeaks from "../components/sections/system/HiddenLeaks";
import NineSystems from "../components/sections/system/NineSystems";

export default function System() {
  return (
    <main className='overflow-x-hidden'>
      <Hero />
      <div className='h-[200px] w-screen max-w-[1200px] mx-auto flex flex-col justify-center items-center'>
        <h2 className='text-center loyalty-text mb-2'>Momentum </h2>
        <p className='text-center w-full px-4 md:px-0 md:w-2/3 hero-quote font-fanwood mx-auto'>The goal is not more marketing activity. The goal is building a restaurant that systematically increases customer value, customer loyalty, and predictable revenue.</p>
      </div>
      <HiddenLeaks />
      <NineSystems />
      <CTA />
    </main>
  )
}