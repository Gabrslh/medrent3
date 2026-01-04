
import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Activity } from 'lucide-react';

const clinicTypes = [
  {
    url: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000",
    title: "Centros Cirúrgicos de Alta Complexidade",
    tag: "Protocolo Hospitalar"
  },
  {
    url: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=1000",
    title: "Suítes de Estética Avançada e Dermatologia",
    tag: "High-End Aesthetics"
  },
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
    title: "Consultórios Multidisciplinares Premium",
    tag: "Expert Consulting"
  },
  {
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1000",
    title: "Clínicas de Psicologia e Bem-estar Mental",
    tag: "Silent Spaces"
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clinicTypes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % clinicTypes.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + clinicTypes.length) % clinicTypes.length);

  return (
    <section className="relative pt-24 pb-12 md:pt-48 md:pb-32 overflow-hidden bg-[#F8FAFC]">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[300px] md:w-[700px] h-[300px] md:h-[700px] bg-blue-100/40 rounded-full blur-[80px] md:blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="inline-flex items-center gap-2 md:gap-3 px-3 py-1 md:px-4 md:py-1.5 bg-white border border-slate-200 rounded-full shadow-sm text-[10px] md:text-xs font-bold text-blue-700 uppercase tracking-widest">
            <Activity size={14} />
            Gestão Estratégica
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight md:leading-[1.1] text-slate-900">
            A liberdade do <span className="text-blue-600 block sm:inline">consultório sob demanda.</span>
          </h1>

          <p className="text-base md:text-xl text-slate-600 max-w-lg leading-relaxed">
            Elimine 100% dos seus custos fixos. Atenda seus pacientes nos endereços mais prestigiados com infraestrutura técnica certificada.
          </p>

          <div className="flex flex-col gap-3 md:flex-row md:gap-4 pt-2 md:pt-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
              Encontrar Unidade
              <ArrowRight size={20} />
            </button>
            <button className="bg-white border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 text-slate-700 px-8 py-4 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-bold transition-all flex items-center justify-center shadow-sm active:scale-95">
              Anunciar Espaço
            </button>
          </div>

          <div className="flex items-center gap-3 md:gap-5 pt-2">
            <div className="flex -space-x-2 md:-space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i} 
                  src={`https://i.pravatar.cc/150?u=${i + 40}`} 
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-white shadow-sm object-cover" 
                  alt="Expert" 
                />
              ))}
            </div>
            <p className="text-xs md:text-sm text-slate-500 font-medium">
              Escolha de <span className="text-slate-900 font-bold">+800 especialistas</span>
            </p>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 group px-2 md:px-0">
          <div className="relative z-10 rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-[4/3] bg-slate-200 border-4 md:border-8 border-white">
            {clinicTypes.map((clinic, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
              >
                <img 
                  src={clinic.url} 
                  className="w-full h-full object-cover transform transition-transform duration-[10s] scale-105" 
                  alt={clinic.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-6 md:bottom-12 left-6 right-6 md:left-10 md:right-10 text-right pointer-events-none">
                  <span className="inline-block px-3 py-1 md:px-4 md:py-1 bg-blue-600 text-white rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-2 md:mb-3 shadow-lg">
                    {clinic.tag}
                  </span>
                  <p className="text-lg md:text-2xl lg:text-3xl font-serif font-bold text-white leading-tight">
                    {clinic.title}
                  </p>
                </div>
              </div>
            ))}

            <div className="absolute top-4 right-6 md:top-10 md:right-10 flex gap-1 z-20">
              {clinicTypes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1 md:h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-6 md:w-10 bg-white' : 'w-1 md:w-2 bg-white/30'}`}
                />
              ))}
            </div>
          </div>

          <button 
            onClick={prevSlide} 
            className="absolute left-0 md:left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 active:scale-90"
          >
            <ChevronLeft size={18} />
          </button>
          
          <button 
            onClick={nextSlide} 
            className="absolute right-0 md:right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 active:scale-90"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
