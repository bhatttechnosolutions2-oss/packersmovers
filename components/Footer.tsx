
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ChevronDown } from 'lucide-react';
import { Page } from '../App';

interface FooterProps {
  onNavigate?: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [mobileSections, setMobileSections] = useState<Record<string, boolean>>({
    services: false,
    cities: false,
    contact: false
  });

  const toggleSection = (name: string) => {
    setMobileSections(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <footer id="footer" className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 lg:col-span-1">
            <div 
              className="flex items-center gap-2 mb-6 cursor-pointer" 
              onClick={() => onNavigate?.('home')}
            >
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-xl">B</span>
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">
                BOXIGO<span className="text-secondary">.</span>
              </span>
            </div>
            <p className="text-white/70 leading-relaxed mb-8">
              India's leading platform for finding reliable packers and movers. We simplify your relocation journey with technology and trust.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <button 
              onClick={() => toggleSection('services')}
              className="w-full flex lg:hidden items-center justify-between py-4 border-b border-white/10 text-left"
            >
              <h4 className="text-lg font-bold">Quick Links</h4>
              <ChevronDown size={20} className={`transition-transform ${mobileSections.services ? 'rotate-180' : ''}`} />
            </button>
            <h4 className="hidden lg:block text-lg font-bold mb-6">Quick Links</h4>
            <ul className={`lg:flex flex-col gap-3 mt-4 lg:mt-0 ${mobileSections.services ? 'flex' : 'hidden'}`}>
              <li><button onClick={() => onNavigate?.('home')} className="text-white/70 hover:text-white transition-colors text-left">Home</button></li>
              <li><button onClick={() => onNavigate?.('services')} className="text-white/70 hover:text-white transition-colors text-left">Our Services</button></li>
              <li><button onClick={() => onNavigate?.('quote')} className="text-white/70 hover:text-white transition-colors text-left">Get Quote</button></li>
              <li><button onClick={() => onNavigate?.('faq')} className="text-white/70 hover:text-white transition-colors text-left">FAQ</button></li>
              <li><button onClick={() => onNavigate?.('contact')} className="text-white/70 hover:text-white transition-colors text-left">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <button 
              onClick={() => toggleSection('cities')}
              className="w-full flex lg:hidden items-center justify-between py-4 border-b border-white/10 text-left"
            >
              <h4 className="text-lg font-bold">Top Cities</h4>
              <ChevronDown size={20} className={`transition-transform ${mobileSections.cities ? 'rotate-180' : ''}`} />
            </button>
            <h4 className="hidden lg:block text-lg font-bold mb-6">Top Cities</h4>
            <ul className={`lg:flex flex-col gap-3 mt-4 lg:mt-0 ${mobileSections.cities ? 'flex' : 'hidden'}`}>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Packers and Movers in Bangalore</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Packers and Movers in Mumbai</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Packers and Movers in Delhi</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Packers and Movers in Pune</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Packers and Movers in Hyderabad</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors">Packers and Movers in Chennai</a></li>
            </ul>
          </div>

          <div>
            <button 
              onClick={() => toggleSection('contact')}
              className="w-full flex lg:hidden items-center justify-between py-4 border-b border-white/10 text-left"
            >
              <h4 className="text-lg font-bold">Contact Info</h4>
              <ChevronDown size={20} className={`transition-transform ${mobileSections.contact ? 'rotate-180' : ''}`} />
            </button>
            <h4 className="hidden lg:block text-lg font-bold mb-6">Contact Info</h4>
            <div className={`lg:flex flex-col gap-5 mt-4 lg:mt-0 ${mobileSections.contact ? 'flex' : 'hidden'}`}>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/10 rounded-lg shrink-0"><MapPin size={18} /></div>
                <p className="text-white/70 text-sm">123 Logistics Hub, Electronic City Phase 1, Bangalore, KA - 560100</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white/10 rounded-lg shrink-0"><Phone size={18} /></div>
                <p className="text-white/70 text-sm">1800-123-4567</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white/10 rounded-lg shrink-0"><Mail size={18} /></div>
                <p className="text-white/70 text-sm">support@boxigo.in</p>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/50">
          <p>© 2024 Boxigo Logistics Solutions Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
