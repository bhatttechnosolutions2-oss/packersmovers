
import React from 'react';
import { ClipboardList, Calculator, Coffee } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <ClipboardList size={32} className="text-primary" />,
      title: 'Share Move Details',
      desc: 'Tell us about your items, destination, and preferred move date.'
    },
    {
      icon: <Calculator size={32} className="text-primary" />,
      title: 'Get Instant Estimate',
      desc: 'Receive a transparent, all-inclusive quote based on your specific requirements.'
    },
    {
      icon: <Coffee size={32} className="text-primary" />,
      title: 'Book & Relax',
      desc: 'Our professionals handle everything from packing to delivery while you rest.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">How it Works</h2>
          <div className="w-20 h-1.5 bg-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Decorative lines (Desktop only) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px border-t-2 border-dashed border-borderSoft -translate-y-1/2 z-0"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 bg-white p-8 rounded-3xl border border-borderSoft shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 flex flex-col items-center text-center group">
              <div className="w-20 h-20 bg-bgLight rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <div className="group-hover:text-white transition-colors">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-textSecondary leading-relaxed">{step.desc}</p>
              
              {/* Step number badge */}
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                {idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
