
import React from 'react';
import { Award, Users, ShieldCheck, Clock } from 'lucide-react';

const TrustStrip: React.FC = () => {
  const stats = [
    { icon: <Award className="text-primary" />, label: '10+ Years Experience' },
    { icon: <Users className="text-primary" />, label: '10,000+ Happy Customers' },
    { icon: <ShieldCheck className="text-primary" />, label: 'Safe & Secure Packing' },
    { icon: <Clock className="text-primary" />, label: 'On-Time Delivery' },
  ];

  return (
    <div className="bg-bgLight py-8 border-y border-borderSoft">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <p className="text-sm md:text-base font-semibold text-textPrimary leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustStrip;
