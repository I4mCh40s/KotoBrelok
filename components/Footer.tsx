import React from 'react';
import { Instagram, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-brown text-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h4 className="text-2xl font-bold mb-2">KOTO.BRELOK</h4>
            <p className="text-orange-200/80">Храним моменты и воспоминания.</p>
          </div>

          <div className="flex space-x-6 mb-6 md:mb-0">
             <a href="https://www.instagram.com/koto.brelok/" target="_blank" rel="noopener noreferrer" aria-label="KOTO.BRELOK Instagram" className="hover:text-brand-accent transition-colors">
               <Instagram size={24} />
             </a>
          </div>

          <div className="text-sm text-orange-200/60 flex items-center">
            <span>Made with</span>
            <Heart size={14} className="mx-1 text-red-500 fill-current" />
            <span>by </span>
            <a href="https://t.me/vitalyiam" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors ml-1">
              Vitaly
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;