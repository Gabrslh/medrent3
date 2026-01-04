
import React from 'react';
import { Search, Calendar, Stethoscope } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Search size={28} />,
      title: "Mapeamento",
      desc: "Localize espaços por especialidade e geolocalização estratégica."
    },
    {
      icon: <Calendar size={28} />,
      title: "Reserva",
      desc: "Selecione o período e pague em ambiente 100% seguro."
    },
    {
      icon: <Stethoscope size={28} />,
      title: "Atendimento",
      desc: "Foque no ato clínico. A infraestrutura opera sob nossa gestão."
    }
  ];

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Fluxo Operacional</h2>
          <p className="text-gray-600">Sua jornada simplificada de ponta a ponta.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-50 -translate-y-1/2 -z-10" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white flex flex-col items-center text-center group px-4">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-full bg-white border border-slate-100 shadow-lg shadow-slate-200/50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 mb-6">
                {step.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[240px]">{step.desc}</p>
              
              {/* Mobile Arrow/Divider */}
              {idx < steps.length - 1 && (
                <div className="md:hidden w-px h-8 bg-slate-100 my-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
