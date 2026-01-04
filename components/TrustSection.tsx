
import React from 'react';
import { ShieldCheck, CheckCircle, Headphones } from 'lucide-react';

const TrustSection: React.FC = () => {
  return (
    <section id="seguranca" className="py-16 md:py-24 bg-white border-y border-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="order-2 md:order-1">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
              className="rounded-2xl md:rounded-[2.5rem] shadow-2xl" 
              alt="Ambiente Seguro" 
            />
            <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-blue-600 text-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl flex items-center gap-3">
              <ShieldCheck size={24} className="md:w-8 md:h-8" />
              <div className="leading-tight">
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">Confiança</p>
                <p className="text-sm md:text-lg font-bold">Protocolo Seguro</p>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6 md:space-y-8 order-1 md:order-2">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-tight">Segurança de<br className="hidden md:block" /> ponta a ponta</h2>
          <p className="text-base md:text-lg text-gray-500 leading-relaxed">
            Sua reputação é sagrada. O protocolo <span className="font-bold text-slate-900">MedRent Care</span> assegura que cada detalhe técnico e jurídico esteja em conformidade absoluta.
          </p>
          
          <div className="space-y-5 md:space-y-6">
            <div className="flex gap-4 group">
              <div className="bg-emerald-50 p-2 h-fit rounded-lg text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm md:text-base">Espaços Verificados</h4>
                <p className="text-gray-500 text-xs md:text-sm">Vistoria técnica mensal seguindo as normas vigentes da ANVISA.</p>
              </div>
            </div>
            <div className="flex gap-4 group">
              <div className="bg-blue-50 p-2 h-fit rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <CheckCircle size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm md:text-base">Transações Blindadas</h4>
                <p className="text-gray-500 text-xs md:text-sm">Criptografia bancária e liberação de valores somente após o check-in.</p>
              </div>
            </div>
            <div className="flex gap-4 group">
              <div className="bg-slate-50 p-2 h-fit rounded-lg text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all">
                <Headphones size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm md:text-base">Concierge 24h</h4>
                <p className="text-gray-500 text-xs md:text-sm">Time de suporte dedicado para resolver qualquer demanda logística.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
