
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { Page } from '../App';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  activePage: Page;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activePage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: 'home' as const },
    { name: 'Services', page: 'services' as const },
    { name: 'Get Quote', page: 'quote' as const },
    { name: 'FAQ', page: 'faq' as const },
    { name: 'Contact', page: 'contact' as const },
  ];

  const handleLinkClick = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || activePage !== 'home' ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => handleLinkClick('home')}
        >
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">B</span>
          </div>
          <span className="text-xl font-display font-bold text-primary tracking-tight">
            BOXIGO<span className="text-secondary">.</span>
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleLinkClick(link.page)}
              className={`text-sm font-medium transition-colors ${
                activePage === link.page ? 'text-secondary border-b-2 border-secondary' : 'text-textPrimary hover:text-secondary'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href="tel:1800-123-4567" className="flex items-center gap-2 text-textPrimary hover:text-primary transition-colors">
            <Phone size={18} className="text-secondary" />
            <span className="font-semibold text-sm">1800-123-4567</span>
          </a>
          <button 
            onClick={() => handleLinkClick('quote')}
            className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-opacity-90 transition-all shadow-sm"
          >
            Get Quote
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <a href="tel:1800-123-4567" className="p-2 text-primary">
            <Phone size={24} />
          </a>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-primary"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <div 
        className={`lg:hidden fixed inset-0 bg-white z-40 transition-transform duration-300 transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleLinkClick(link.page)}
              className={`text-lg font-semibold border-b border-borderSoft pb-4 flex items-center justify-between text-left ${
                activePage === link.page ? 'text-secondary' : 'text-textPrimary'
              }`}
            >
              {link.name}
              <ArrowRight size={18} className="text-secondary" />
            </button>
          ))}
          <div className="mt-4 flex flex-col gap-4">
            <button onClick={() => handleLinkClick('quote')} className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg">
              Get Instant Quote
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
