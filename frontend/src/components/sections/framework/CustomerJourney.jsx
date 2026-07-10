import { JOURNEY_DATA } from '../../../data/framework/constants';

export default function CustomerJourney() {
  return (
    
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 lg:mb-12 px-2">
          <h2 className="section-title mb-3">
            The Customer Journey That Drives Repeat Revenue
          </h2>
          <p className="section-subtitle max-w-3xl">
            High-growth restaurants don't just serve customers once—they systematically bring them back again and again.
          </p>
        </div>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {JOURNEY_DATA.map((card, index) => (
            <div
              key={index}
             
              className="group bg-white border border-black p-6 lg:p-8 relative overflow-hidden flex flex-col cursor-default"
            >
              
              {/* THE SHUTTER (Empty Div that slides up on hover) */}
              <div className="absolute inset-0 bg-[#017851] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />

              {/* THE CONTENT */}
              <div className="relative z-10 flex-1 flex flex-col">
                
                {/* Margins tightened (mb-4) */}
                <span className="journey-number section-title italic text-[#84B09E] mb-4 block transition-colors duration-500">
                  {card.id}
                </span>

                {/* Margins tightened (mb-3) */}
                <h3 className="card-title text-black group-hover:text-white transition-colors duration-500 mb-3">
                  {card.title}
                </h3>

                {/* Divider Line - Margins tightened (mb-4) */}
                <div className="w-12 h-[2px] bg-[#84B09E] mb-4" />

                {/* Margins tightened (mb-2) */}
                <h4 className="card-highlight text-black group-hover:text-white transition-colors duration-500 mb-2">
                  {card.highlight}
                </h4>

                {/* Body Text */}
                <p className="card-body text-gray-600 group-hover:text-gray-100 transition-colors duration-500">
                  {card.body}
                </p>
                
              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}