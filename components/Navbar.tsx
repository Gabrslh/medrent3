
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm py-3 md:py-4' : 'bg-transparent py-5 md:py-8'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 md:gap-3 group cursor-pointer">
          <div className="w-9 h-9 md:w-11 md:h-11 bg-slate-900 rounded-xl md:rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6 shadow-lg shadow-slate-900/10">
            <span className="text-white font-bold text-lg md:text-xl">M</span>
          </div>
          <span className={`text-xl md:text-2xl font-bold tracking-tight text-slate-900`}>
            Med<span className="text-blue-600">Rent</span>
          </span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10 text-xs md:text-sm font-semibold text-slate-600">
          <a href="#como-funciona" className="hover:text-blue-600 transition-colors relative group">
            Como funciona
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
          </a>
          <a href="#diferenciais" className="hover:text-blue-600 transition-colors relative group">
            Diferenciais
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
          </a>
          <a href="#avaliacoes" className="hover:text-blue-600 transition-colors relative group">
            Avaliações
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
          </a>
          <a href="#seguranca" className="hover:text-blue-600 transition-colors relative group">
            Segurança
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
          </a>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-xl transition-all shadow-xl shadow-slate-900/10 active:scale-95 font-bold">
            Começar Agora
          </button>
        </div>

        {/* Simplified Mobile Action */}
        <button className="lg:hidden bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-blue-600/20 active:scale-95">
          Agendar
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
