
import React from 'react';
import { Home, Map, Truck, Building2, Car, Warehouse, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onViewAll?: () => void;
}

const Services: React.FC<ServicesProps> = ({ onViewAll }) => {
  const services = [
    {
      icon: <Home size={28} />,
      title: 'House Shifting',
      desc: 'Hassle-free relocation for apartments, houses, and villas.'
    },
    {
      icon: <Map size={28} />,
      title: 'Local Moving',
      desc: 'Efficient shifting within the city with same-day delivery.'
    },
    {
      icon: <Truck size={28} />,
      title: 'Intercity Moving',
      desc: 'Long distance transport with GPS tracking and safety.'
    },
    {
      icon: <Building2 size={28} />,
      title: 'Office Relocation',
      desc: 'Minimal downtime for your business assets and IT setup.'
    },
    {
      icon: <Car size={28} />,
      title: 'Vehicle Transport',
      desc: 'Specialized carriers for safe bike and car transport.'
    },
    {
      icon: <Warehouse size={28} />,
      title: 'Storage & Warehousing',
      desc: 'Secure, climate-controlled space for your extra items.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-bgLight">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Our Premium Services</h2>
            <p className="text-textSecondary max-w-xl">
              We provide tailored moving solutions for every need, ensuring maximum safety and zero stress.
            </p>
          </div>
          {onViewAll && (
            <button 
              onClick={onViewAll}
              className="text-primary font-bold flex items-center gap-2 hover:text-secondary transition-colors underline decoration-2 underline-offset-4"
            >
              View All Services <ArrowRight size={20} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-borderSoft hover:border-primary transition-all group flex flex-col">
              <div className="w-14 h-14 bg-bgLight rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-textSecondary text-sm leading-relaxed mb-6 flex-grow">
                {service.desc}
              </p>
              <button 
                onClick={onViewAll}
                className="flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary group/btn transition-colors text-left"
              >
                Know More <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
