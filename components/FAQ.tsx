
import React, { useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const faqs = [
  {
    q: 'How are the shifting charges calculated?',
    a: 'Charges depend on the volume of goods, distance, packing materials required, and property type (floor, elevator availability, etc.). Use our instant quote tool for an exact estimate.'
  },
  {
    q: 'How much time does it take for local shifting?',
    a: 'Local shifting usually takes between 4-8 hours depending on the items. We aim for same-day completion for all intra-city moves.'
  },
  {
    q: 'Do you provide insurance for my items?',
    a: 'Yes, we provide comprehensive transit and all-risk insurance options to ensure your valuables are protected against any unforeseen damage.'
  },
  {
    q: 'Can I track my intercity move?',
    a: 'Absolutely! Our premium intercity moving service includes real-time GPS tracking accessible via a link sent to your registered mobile number.'
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit/debit cards, UPI, net banking, and cash on delivery for certain service components.'
  }
];

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Frequently Asked Questions</h2>
            <p className="text-textSecondary">Everything you need to know about our process and policies.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`border rounded-2xl transition-all ${openIdx === idx ? 'border-primary shadow-lg bg-bgLight' : 'border-borderSoft'}`}
              >
                <button 
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className={`font-bold text-lg ${openIdx === idx ? 'text-primary' : 'text-textPrimary'}`}>
                    {faq.q}
                  </span>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${openIdx === idx ? 'bg-primary text-white' : 'bg-bgLight text-textSecondary'}`}>
                    {openIdx === idx ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                {openIdx === idx && (
                  <div className="px-6 pb-6 text-textSecondary leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="inline-flex items-center gap-2 font-bold text-primary hover:text-secondary transition-colors underline underline-offset-4">
              View All FAQs <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
