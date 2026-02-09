import React, { useState, useEffect } from 'react';
import { Scale, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm' 
          : 'bg-white/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-primary text-white p-2 rounded-lg shadow-sm">
            <Scale size={24} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 uppercase">
            Firmajurist
          </h2>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Teenused</a>
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Meist</a>
          <a href="#" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Kontakt</a>
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button className="hidden lg:flex items-center justify-center rounded-lg h-11 px-6 bg-primary text-white text-sm font-bold transition-all hover:bg-primary-dark shadow-lg shadow-primary/20 active:scale-95">
            Broneeri konsultatsioon
          </button>
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 shadow-xl py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top-5 duration-200">
          <a href="#" className="text-base font-semibold text-slate-600 hover:text-primary py-2 border-b border-slate-100">Teenused</a>
          <a href="#" className="text-base font-semibold text-slate-600 hover:text-primary py-2 border-b border-slate-100">Meist</a>
          <a href="#" className="text-base font-semibold text-slate-600 hover:text-primary py-2 border-b border-slate-100">Kontakt</a>
          <button className="w-full mt-2 flex items-center justify-center rounded-lg h-12 bg-primary text-white text-base font-bold transition-all hover:bg-primary-dark">
            Broneeri konsultatsioon
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;