
import React from 'react';
import { Phone, FileText } from 'lucide-react';

interface MobileBottomBarProps {
  onGetQuote?: () => void;
}

const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onGetQuote }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-borderSoft z-50 p-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <div className="flex gap-3">
        <a 
          href="tel:1800-123-4567" 
          className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-primary text-primary h-14 rounded-xl font-bold"
        >
          <Phone size={20} />
          Call Now
        </a>
        <button 
          onClick={onGetQuote}
          className="flex-[1.5] flex items-center justify-center gap-2 bg-secondary text-white h-14 rounded-xl font-bold shadow-lg"
        >
          <FileText size={20} />
          Get Free Quote
        </button>
      </div>
    </div>
  );
};

export default MobileBottomBar;
