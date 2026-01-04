
import React from 'react';

const PainSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-5xl font-serif font-bold text-slate-900 mb-8 md:mb-10 leading-tight">
          A agilidade financeira é o <span className="text-blue-600">novo diferencial competitivo.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 text-left mt-10 md:mt-16">
          <div className="space-y-4 md:space-y-5">
            <h3 className="text-lg md:text-2xl font-bold text-slate-900 border-l-4 border-slate-100 pl-4 md:pl-6">Modelo Tradicional</h3>
            <p className="text-slate-500 leading-relaxed text-sm md:text-lg">
              Investimentos em obras e manutenção técnica drenam seu caixa. Salas vazias e custos fixos pesados reduzem drasticamente sua margem operacional.
            </p>
          </div>
          <div className="space-y-4 md:space-y-5">
            <h3 className="text-lg md:text-2xl font-bold text-blue-600 border-l-4 border-blue-600 pl-4 md:pl-6">Modelo MedRent</h3>
            <p className="text-slate-500 leading-relaxed text-sm md:text-lg">
              Converta custos fixos em variáveis. Atenda onde seu paciente está com agilidade e zero burocracia imobiliária, focando apenas no diagnóstico.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainSection;
