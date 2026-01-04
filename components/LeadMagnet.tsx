
import React, { useState } from 'react';
import { Sparkles, Check } from 'lucide-react';

const LeadMagnet: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 md:py-24 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px]" />
      
      <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 bg-white/5 border border-white/10 rounded-full text-blue-400 font-bold text-[10px] md:text-sm mb-6 md:mb-8 uppercase tracking-widest">
          <Sparkles size={14} />
          Lista de Espera VIP
        </div>
        
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 md:mb-6">
          Antecipe o <span className="text-blue-500">próximo nível</span> da sua carreira.
        </h2>
        <p className="text-slate-400 text-sm md:text-lg mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
          Seja um dos primeiros a operar em nossa rede e ganhe condições exclusivas para as suas primeiras reservas.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:flex-row md:gap-4 max-w-xl mx-auto">
            <input 
              required 
              type="text" 
              placeholder="Nome" 
              className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-600 transition-all text-sm" 
            />
            <input 
              required 
              type="email" 
              placeholder="E-mail" 
              className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-blue-600 transition-all text-sm" 
            />
            <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-blue-600/20 active:scale-95 whitespace-nowrap text-sm">
              Garantir Acesso
            </button>
          </form>
        ) : (
          <div className="bg-white/5 p-8 md:p-12 rounded-2xl md:rounded-[2.5rem] border border-white/10 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="text-white" size={32} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-2">Solicitação Recebida</h3>
            <p className="text-slate-400 text-sm">Entraremos em contato com seus acessos em breve.</p>
          </div>
        )}
        
        <p className="mt-8 text-[10px] text-slate-500 uppercase tracking-widest">Privacidade e conformidade garantidas</p>
      </div>
    </section>
  );
};

export default LeadMagnet;
