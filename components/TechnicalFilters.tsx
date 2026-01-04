
import React from 'react';
import { ShieldCheck, Trash2, Wind, Users, Sparkles, Activity } from 'lucide-react';

const TechnicalFilters: React.FC = () => {
  const filters = [
    { icon: <ShieldCheck size={20} />, label: "Alvará Sanitário Vigente" },
    { icon: <Trash2 size={20} />, label: "Protocolo de Resíduos" },
    { icon: <Wind size={20} />, label: "Climatização Hospitalar" },
    { icon: <Users size={20} />, label: "Front-desk Especializado" },
    { icon: <Activity size={20} />, label: "Suporte à Vida" },
    { icon: <Sparkles size={20} />, label: "Pequenos Procedimentos" },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="mb-10 md:mb-12 text-center md:text-left">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Padrões de Excelência</h2>
          <p className="text-gray-600 max-w-2xl">Curadoria focada 100% no rigor normativo da saúde e estética avançada.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {filters.map((f, i) => (
            <div key={i} className="bg-white p-5 md:p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform group active:scale-95">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <span className="text-[10px] md:text-xs font-bold text-gray-800 leading-tight uppercase tracking-wide">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalFilters;
