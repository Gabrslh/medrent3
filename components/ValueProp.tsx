
import React from 'react';
import { Clock, Filter, MapPin, TrendingUp, Calendar, ShieldCheck } from 'lucide-react';

const ValueProp: React.FC = () => {
  return (
    <section id="diferenciais" className="py-16 md:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Soluções 360º</h2>
          <p className="text-gray-600">Conectamos excelência profissional a espaços de alto padrão.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* For Professionals */}
          <div className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
            <div className="mb-6 md:mb-8">
              <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Para o Profissional</span>
              <h3 className="text-xl md:text-2xl font-bold mt-4 text-gray-900">Atenda sem barreiras físicas</h3>
            </div>
            <ul className="space-y-6">
              {[
                { icon: <Clock className="text-blue-600" size={20} />, title: "Flexibilidade total", desc: "Reserve por hora ou turno de acordo com sua demanda real." },
                { icon: <Filter className="text-blue-600" size={20} />, title: "Rigor Técnico", desc: "Maca Elétrica, Autoclave e Alvará Sanitário garantidos." },
                { icon: <MapPin className="text-blue-600" size={20} />, title: "Localizações Premium", desc: "Endereços que transmitem autoridade e valorizam sua consulta." }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">{item.title}</h4>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* For Owners */}
          <div className="bg-white p-8 md:p-12 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
            <div className="mb-6 md:mb-8">
              <span className="bg-slate-50 text-slate-900 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Para a Clínica</span>
              <h3 className="text-xl md:text-2xl font-bold mt-4 text-gray-900">Rentabilize seus m² ociosos</h3>
            </div>
            <ul className="space-y-6">
              {[
                { icon: <TrendingUp className="text-slate-900" size={20} />, title: "Lucro Passivo", desc: "Monetize horários em que suas salas ficam vazias." },
                { icon: <Calendar className="text-slate-900" size={20} />, title: "Gestão Automatizada", desc: "Agenda e pagamentos integrados sem carga administrativa." },
                { icon: <ShieldCheck className="text-slate-900" size={20} />, title: "Segurança Jurídica", desc: "Seguro contra danos e curadoria rigorosa de profissionais." }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">{item.title}</h4>
                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
