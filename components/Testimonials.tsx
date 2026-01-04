
import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Amit Patel',
    city: 'Ahmedabad',
    stars: 5,
    text: 'Extremely professional team. They packed my entire 3BHK house in just 4 hours and not a single item was damaged. Highly recommended!'
  },
  {
    name: 'Priya Sundar',
    city: 'Bangalore',
    stars: 5,
    text: 'Moved my office setup during the weekend. Boxigo team was very coordinated and the pricing was exactly what they quoted upfront.'
  },
  {
    name: 'Vikram Singh',
    city: 'Delhi',
    stars: 4,
    text: 'Safe and on-time delivery. The tracking feature for my intercity move to Mumbai was very helpful. Worth every penny!'
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-bgLight">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">What Our Clients Say</h2>
          <p className="text-textSecondary">Real stories from real customers who trusted us with their move.</p>
        </div>

        <div className="max-w-4xl mx-auto relative px-4">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((item, idx) => (
                <div key={idx} className="w-full shrink-0 px-4">
                  <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl relative border border-borderSoft">
                    <Quote className="absolute top-8 right-8 text-bgLight" size={80} />
                    <div className="relative z-10">
                      <div className="flex gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={20} 
                            className={i < item.stars ? "text-secondary fill-secondary" : "text-borderSoft"} 
                          />
                        ))}
                      </div>
                      <p className="text-lg md:text-2xl text-textPrimary font-medium leading-relaxed mb-8 italic">
                        "{item.text}"
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                          {item.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-primary">{item.name}</h4>
                          <p className="text-textSecondary text-sm">{item.city}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center mt-10 gap-4">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-md"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-opacity-90 transition-all shadow-md"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center mt-6 gap-2">
            {testimonials.map((_, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 bg-secondary' : 'w-2 bg-borderSoft'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
