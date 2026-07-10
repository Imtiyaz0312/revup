import React from 'react'
import Hero from '../components/sections/home/Hero.jsx'
import HarshReality from '../components/sections/home/HarshReality.jsx'
import RevenueMultipliers from '../components/sections/home/RevenueMultipliers.jsx'
import IntroducingSystem from '../components/sections/home/IntroducingSystem.jsx'
import WhyAgenciesFail from '../components/sections/home/WhyAgenciesFail.jsx'
import RevenueFormula from '../components/sections/home/RevenueFormula.jsx'
import WhoFor from '../components/sections/home/WhoFor.jsx'
import ImplementationProcess from '../components/sections/home/ImplementationProcess.jsx'
import CTA from '../components/sections/home/CTA.jsx'
import RestaurantsOverlook from '../components/sections/home/RestaurantsOverlook.jsx'
import HiddenRevenue from '../components/sections/home/HiddenRevenue.jsx'

export default function Home() {
  return (
    <main className='overflow-x-hidden'>
      <Hero />
      <div className='h-[200px] w-screen max-w-[1200px] mx-auto flex flex-col justify-center items-center'>
        <h2 className='text-center loyalty-text mb-2'>Loyalty </h2>
        <p className='text-center w-full px-4 md:px-0 md:w-2/3 hero-quote font-fanwood mx-auto'>“Most restaurants lose customers after their first visit. We build automated customer retention systems that bring them back again and again—boosting repeat visits, reviews, bookings, and revenue on autopilot.”</p>
      </div>
      <HarshReality />
      <RevenueMultipliers />
      <IntroducingSystem />
      <WhyAgenciesFail />
      <HiddenRevenue />
      <RevenueFormula />
      <RestaurantsOverlook />
      <WhoFor />
      <ImplementationProcess />
      <CTA />
    </main>
  )
}
