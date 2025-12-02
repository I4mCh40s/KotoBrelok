import React, { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/90 backdrop-blur-md shadow-sm border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-brand-accent p-2 rounded-full text-white">
                <Heart size={20} fill="currentColor" />
              </div>
              <span className="font-bold text-xl text-brand-brown tracking-wide">KOTO.BRELOK</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-brand-brown hover:text-brand-accent transition-colors font-semibold">О нас</a>
            <a href="#process" className="text-brand-brown hover:text-brand-accent transition-colors font-semibold">Процесс</a>
            <a href="#gallery" className="text-brand-brown hover:text-brand-accent transition-colors font-semibold">Галерея</a>
            <a href="#pricing" className="text-brand-brown hover:text-brand-accent transition-colors font-semibold">Стоимость</a>
            <a href="#contact" className="px-4 py-2 rounded-full bg-brand-accent text-white font-bold hover:bg-orange-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Заказать
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-brown hover:text-brand-accent">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-cream border-b border-orange-100 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-orange-50 hover:text-brand-accent">О нас</a>
            <a href="#process" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-orange-50 hover:text-brand-accent">Процесс</a>
            <a href="#gallery" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-orange-50 hover:text-brand-accent">Галерея</a>
            <a href="#pricing" className="block px-3 py-2 rounded-md text-base font-medium text-brand-brown hover:bg-orange-50 hover:text-brand-accent">Стоимость</a>
            <a href="#contact" className="block px-3 py-2 mt-4 text-center rounded-md text-base font-bold bg-brand-accent text-white">Заказать</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;