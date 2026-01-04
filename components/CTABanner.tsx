
import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTABanner: React.FC = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="bg-primary rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden group">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative z-10 text-center md:text-left max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              Planning to move? <br className="hidden md:block" />
              Get your free quote now
            </h2>
            <p className="text-white/80 text-lg md:text-xl">
              Takes less than 60 seconds. No obligation. <br />
              Save up to 30% on your shifting costs.
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-4">
             <button className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-all shadow-xl flex items-center gap-3 group-hover:bg-secondary group-hover:text-white">
                Get Free Estimate <ArrowRight size={24} />
             </button>
             <p className="text-white/60 text-sm">Join 10,000+ happy movers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
