
import React, { useState } from 'react';
import { Plus, Minus, Search, HelpCircle } from 'lucide-react';

const faqData = [
  {
    category: 'General',
    questions: [
      { q: 'What services does Boxigo offer?', a: 'We offer a complete range of services including house shifting, local moving, intercity relocation, office shifting, vehicle transport, and storage facilities.' },
      { q: 'How early should I book my move?', a: 'We recommend booking at least 2-3 days in advance for local moves and 5-7 days for intercity moves to ensure availability and proper planning.' },
      { q: 'Is there any hidden cost?', a: 'No. Our quotes are transparent and comprehensive. The only time a quote might change is if there is a significant discrepancy in the items shared during booking vs actual items.' }
    ]
  },
  {
    category: 'Packing & Safety',
    questions: [
      { q: 'What kind of packing material do you use?', a: 'We use premium multi-layer packing including bubble wrap, corrugated sheets, stretch film, and heavy-duty carton boxes for maximum safety.' },
      { q: 'Do you provide insurance?', a: 'Yes, we provide transit and all-risk insurance options. Our team will explain the coverage details during the survey or booking.' },
      { q: 'How do you handle fragile items like glass or electronics?', a: 'Fragile items are packed with extra layers of cushioning and packed in specialized crates if required. They are labelled "Fragile" and handled with top priority.' }
    ]
  },
  {
    category: 'Pricing & Payments',
    questions: [
      { q: 'How are intercity moving charges calculated?', a: 'Intercity charges are based on distance, truck size, volume of goods, and additional services like packing/unpacking or vehicle transport.' },
      { q: 'What are the payment terms?', a: 'Typically, we take a small token amount for booking, 80% on loading, and the remaining 20% on delivery. We accept all digital payment methods.' }
    ]
  }
];

const FAQPage: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('General-0');
  const [activeCategory, setActiveCategory] = useState('General');

  return (
    <div className="pt-24 pb-20 bg-white">
      <section className="bg-bgLight py-16 md:py-24 border-b border-borderSoft">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-8">Got Questions? We have Answers.</h1>
          <div className="max-w-2xl mx-auto relative">
            <div className="flex items-center bg-white rounded-2xl border border-borderSoft p-4 shadow-lg focus-within:border-primary transition-all">
              <Search size={24} className="text-textSecondary mr-3" />
              <input type="text" placeholder="Search for questions (e.g. pricing, safety...)" className="bg-transparent border-none outline-none w-full text-lg font-medium" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            <aside className="w-full lg:w-1/4">
              <div className="sticky top-28 space-y-2">
                <h3 className="text-sm font-bold text-textSecondary uppercase tracking-widest mb-4 ml-4">Categories</h3>
                {faqData.map((cat) => (
                  <button
                    key={cat.category}
                    onClick={() => setActiveCategory(cat.category)}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl font-bold transition-all text-left ${
                      activeCategory === cat.category ? 'bg-primary text-white shadow-lg' : 'hover:bg-bgLight text-textPrimary'
                    }`}
                  >
                    <HelpCircle size={18} />
                    {cat.category}
                  </button>
                ))}
              </div>
            </aside>

            <div className="w-full lg:w-3/4">
              <div className="space-y-4">
                {faqData.find(c => c.category === activeCategory)?.questions.map((faq, idx) => {
                  const id = `${activeCategory}-${idx}`;
                  const isOpen = openId === id;
                  return (
                    <div 
                      key={id} 
                      className={`border rounded-2xl transition-all ${isOpen ? 'border-primary shadow-xl bg-bgLight' : 'border-borderSoft hover:border-textSecondary'}`}
                    >
                      <button 
                        onClick={() => setOpenId(isOpen ? null : id)}
                        className="w-full px-8 py-6 text-left flex items-center justify-between gap-4"
                      >
                        <span className={`font-bold text-xl ${isOpen ? 'text-primary' : 'text-textPrimary'}`}>
                          {faq.q}
                        </span>
                        <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-primary text-white' : 'bg-bgLight text-textSecondary'}`}>
                          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-8 pb-8 text-textSecondary text-lg leading-relaxed animate-fadeIn">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-20 p-12 bg-primary rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="text-3xl font-display font-bold mb-2">Still have questions?</h3>
                  <p className="text-white/70">Our support team is available 24/7 to assist you with any queries.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-secondary hover:text-white transition-all shadow-lg">Chat with us</button>
                  <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">Send an email</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
