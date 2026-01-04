
import React, { useState } from 'react';
import { Home, Map, Truck, Building2, Car, Warehouse, CheckCircle2, ArrowRight, Shield, Zap, Clock } from 'lucide-react';

const detailedServices = [
  {
    id: 'house',
    icon: <Home size={32} />,
    title: 'House Shifting',
    tagline: 'Moving your memories, not just boxes',
    desc: 'Our house shifting service is designed to take the stress out of your residential relocation. From 1BHK apartments to large villas, we handle everything with care.',
    features: [
      'Multi-layer bubble and stretch wrap packing',
      'Specialized handling for fragile items & glass',
      'Systematic loading with heavy-duty equipment',
      'Assistance with basic appliance setup'
    ],
    bg: 'bg-blue-50'
  },
  {
    id: 'local',
    icon: <Map size={32} />,
    title: 'Local Moving',
    tagline: 'The fastest way across your city',
    desc: 'Need to move across the street or to the other side of town? Our local moving teams are experts in navigating city traffic and narrow lanes.',
    features: [
      'Same-day pickup and delivery',
      'Hourly or flat-rate pricing models',
      'Expert local crew with verified backgrounds',
      'Compact vehicles for narrow city roads'
    ],
    bg: 'bg-orange-50'
  },
  {
    id: 'intercity',
    icon: <Truck size={32} />,
    title: 'Intercity Moving',
    tagline: 'Connecting cities, delivering trust',
    desc: 'Moving to a new city can be daunting. We make it easy with our nationwide network and specialized long-haul logistics.',
    features: [
      'Dedicated containerized vehicles',
      'Real-time GPS tracking link for customers',
      'Transit insurance coverage up to full value',
      'Consolidated moving options for budget savings'
    ],
    bg: 'bg-green-50'
  },
  {
    id: 'office',
    icon: <Building2 size={32} />,
    title: 'Office Relocation',
    tagline: 'Zero-downtime business moving',
    desc: 'We understand that every hour your office is closed is a loss. Our team works weekends and nights to ensure your business keeps running.',
    features: [
      'IT equipment and server rack specialization',
      'Labelled packing for easy employee desk setup',
      'Confidential document handling',
      'Dismantling and re-fitting of office furniture'
    ],
    bg: 'bg-purple-50'
  },
  {
    id: 'vehicle',
    icon: <Car size={32} />,
    title: 'Vehicle Transport',
    tagline: 'Your ride, our responsibility',
    desc: 'Specialized bike and car carriers ensure your vehicle reaches its destination without a single scratch or extra kilometer.',
    features: [
      'Enclosed specialized car carriers',
      'Custom crates for luxury motorbikes',
      'Inspection report before and after transit',
      'Doorstep pickup and delivery service'
    ],
    bg: 'bg-yellow-50'
  },
  {
    id: 'storage',
    icon: <Warehouse size={32} />,
    title: 'Storage & Warehousing',
    tagline: 'Secure space when you need it',
    desc: 'In between moves or traveling abroad? Our clean, pest-controlled storage facilities are the perfect temporary home for your goods.',
    features: [
      'CCTV monitored 24/7 high-security units',
      'Flexible weekly or monthly terms',
      'Pest-controlled and moisture-proof environment',
      'Inventory management for business storage'
    ],
    bg: 'bg-red-50'
  }
];

const ServicesPage: React.FC = () => {
  const [selectedService, setSelectedService] = useState(detailedServices[0].id);

  const activeService = detailedServices.find(s => s.id === selectedService) || detailedServices[0];

  return (
    <div className="pt-24 pb-20">
      {/* Page Header */}
      <section className="bg-primary py-16 md:py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Service Excellence</p>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Comprehensive Shifting Solutions</h1>
            <p className="text-xl text-white/70 leading-relaxed">
              From packing the smallest teacup to transporting luxury cars across the country, we have a specialized team for every moving need.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar Navigation */}
            <aside className="w-full lg:w-1/3">
              <div className="sticky top-28 bg-bgLight p-6 rounded-[2.5rem] border border-borderSoft shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-6 px-4">Select a Service</h3>
                <nav className="space-y-2">
                  {detailedServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left ${
                        selectedService === service.id 
                        ? 'bg-primary text-white shadow-lg translate-x-2' 
                        : 'bg-white text-textPrimary hover:bg-white/80 border border-transparent'
                      }`}
                    >
                      <div className={`${selectedService === service.id ? 'text-secondary' : 'text-primary'}`}>
                        {service.icon}
                      </div>
                      <span className="font-bold">{service.title}</span>
                      {selectedService === service.id && <ArrowRight className="ml-auto" size={18} />}
                    </button>
                  ))}
                </nav>

                <div className="mt-8 p-6 bg-secondary/10 rounded-2xl border border-secondary/20">
                  <h4 className="font-bold text-primary mb-2">Need a Custom Plan?</h4>
                  <p className="text-sm text-textSecondary mb-4">Our logistics experts can design a tailored moving strategy for you.</p>
                  <button className="w-full bg-secondary text-white py-3 rounded-xl font-bold text-sm">Talk to an Expert</button>
                </div>
              </div>
            </aside>

            {/* Service Detail Content */}
            <div className="w-full lg:w-2/3">
              <div className={`p-8 md:p-12 rounded-[3rem] ${activeService.bg} transition-colors duration-500`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                    {activeService.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">{activeService.title}</h2>
                    <p className="text-secondary font-medium">{activeService.tagline}</p>
                  </div>
                </div>

                <p className="text-lg md:text-xl text-textPrimary leading-relaxed mb-10">
                  {activeService.desc}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {activeService.features.map((feature, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl flex items-start gap-3 shadow-sm border border-black/5">
                      <CheckCircle2 size={24} className="text-secondary shrink-0" />
                      <span className="font-medium text-textPrimary leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-primary p-8 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                  <div>
                    <h4 className="text-xl font-bold mb-2">Ready to move?</h4>
                    <p className="text-white/70">Get a specialized quote for {activeService.title.toLowerCase()}</p>
                  </div>
                  <button className="bg-secondary text-white px-8 py-4 rounded-xl font-bold whitespace-nowrap hover:scale-105 transition-transform shadow-lg">
                    Request Quote Now
                  </button>
                </div>
              </div>

              {/* Trust Section for Services */}
              <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center p-6">
                  <div className="w-14 h-14 bg-bgLight rounded-full flex items-center justify-center text-primary mb-4">
                    <Shield size={28} />
                  </div>
                  <h5 className="font-bold text-primary mb-2">100% Safe Handling</h5>
                  <p className="text-sm text-textSecondary">Every item is treated with extreme care by our experts.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="w-14 h-14 bg-bgLight rounded-full flex items-center justify-center text-primary mb-4">
                    <Clock size={28} />
                  </div>
                  <h5 className="font-bold text-primary mb-2">Punctual Service</h5>
                  <p className="text-sm text-textSecondary">We respect your time. Punctual arrivals & deliveries.</p>
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="w-14 h-14 bg-bgLight rounded-full flex items-center justify-center text-primary mb-4">
                    <Zap size={28} />
                  </div>
                  <h5 className="font-bold text-primary mb-2">Real-time Updates</h5>
                  <p className="text-sm text-textSecondary">Know exactly where your belongings are at all times.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Value Add Section */}
      <section className="py-20 bg-bgLight border-y border-borderSoft">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12 bg-white rounded-[3rem] p-10 md:p-20 shadow-xl border border-borderSoft overflow-hidden relative">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="w-full md:w-1/2 relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-8">Not Just Moving, <br />But Settling In.</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg">01</div>
                  <div>
                    <h5 className="font-bold text-primary text-lg">Unpacking & Organizing</h5>
                    <p className="text-textSecondary">We don't just dump boxes. We help you set up your new home.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg">02</div>
                  <div>
                    <h5 className="font-bold text-primary text-lg">Debris Removal</h5>
                    <p className="text-textSecondary">We take away all the packing trash, leaving your new space spotless.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800" 
                alt="New Home" 
                className="rounded-[2rem] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
