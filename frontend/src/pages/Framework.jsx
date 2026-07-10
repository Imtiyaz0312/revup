import Hero from '../components/sections/framework/Hero.jsx'
import HiddenLeaks from '../components/sections/framework/HiddenLeaks.jsx'
import Loyalty from '../components/sections/framework/Loyalty.jsx'
import OsFramework from '../components/sections/framework/OsFramework.jsx'
import CustomerJourney from '../components/sections/framework/CustomerJourney.jsx'

// 👇 Naya CTA import yahan add kiya hai
import CTA from '../components/sections/framework/CTA.jsx' 

export default function Framework() {
  return (
    <main className='overflow-x-hidden'>
      <Hero />
      
      <div className='h-[200px] w-screen max-w-[1200px] mx-auto flex flex-col justify-center items-center'>
        <h2 className='text-center loyalty-text mb-2'>Retention </h2>
        <p className='text-center w-full px-4 md:px-0 md:w-2/3 hero-quote font-fanwood mx-auto'>
          “Most restaurants focus on getting more customers. Restaurant Revenue OS™ focuses on keeping them using  proven systems that turn one-time guests into loyal regulars and predictable revenue.”
        </p>
      </div>
      
      <OsFramework />
      <HiddenLeaks />
      <Loyalty />
      <CustomerJourney />
      
      {/* 👇 CTA Section ko page ke aakhir mein render kiya hai */}
      <CTA />
      
    </main>
  )
}