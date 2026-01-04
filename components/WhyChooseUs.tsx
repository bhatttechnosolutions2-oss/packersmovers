
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    'Trained professionals with 10+ years experience',
    'High-quality 3-layer packing material',
    'No hidden charges or surprise costs',
    '24/7 dedicated customer support',
    'Damage-free assurance with insurance coverage',
    'Real-time GPS tracking for intercity moves'
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8 leading-tight">
              Why We Are The Best Choice <br className="hidden md:block" />
              For Your Next Move
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-bgLight rounded-2xl border border-transparent hover:border-borderSoft transition-colors">
                  <CheckCircle2 size={20} className="text-secondary mt-0.5 shrink-0" />
                  <span className="text-textPrimary font-medium text-sm md:text-base leading-snug">
                    {reason}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-primary rounded-3xl text-white flex flex-col sm:flex-row items-center gap-6 shadow-xl">
              <div className="text-center sm:text-left">
                <p className="text-sm opacity-80 mb-1">Total Savings Since 2014</p>
                <p className="text-3xl font-display font-bold text-secondary">₹12 Cr+</p>
              </div>
              <div className="w-px h-12 bg-white opacity-20 hidden sm:block"></div>
              <div className="text-center sm:text-left">
                <p className="text-sm opacity-80 mb-1">Satisfied Customers</p>
                <p className="text-3xl font-display font-bold">10k+</p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
             <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
               <img 
                src="https://picsum.photos/id/10/800/600" 
                alt="Professional Moving Team" 
                className="w-full h-auto object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
               <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                    <p className="text-white text-lg font-medium italic">"The team arrived on time and handled my fragile items like their own. Best moving experience ever!"</p>
                    <p className="text-secondary font-bold mt-2">— Rahul Sharma, Mumbai</p>
                  </div>
               </div>
             </div>
             {/* Floating element */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary rounded-full flex flex-col items-center justify-center text-white p-4 shadow-xl hidden md:flex animate-bounce">
                <span className="text-2xl font-bold">4.9/5</span>
                <span className="text-xs text-center font-medium">Google Rating</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
