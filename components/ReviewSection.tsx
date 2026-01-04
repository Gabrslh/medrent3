
import React, { useState } from 'react';
import { Star, MessageSquare, User, Building2, Send, CheckCircle, ShieldCheck, X } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  role: 'professional' | 'owner';
  content: string;
  rating: number;
  date: string;
  target: string;
}

const ReviewSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'clinics' | 'professionals'>('clinics');
  const [isReviewing, setIsReviewing] = useState(false);
  const [rating, setRating] = useState<Record<string, number>>({});
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const reviews: Review[] = [
    {
      id: '1',
      author: 'Dra. Beatriz Silva',
      role: 'professional',
      content: 'A unidade no Itaim apresenta conformidade absoluta. Equipamentos calibrados e recepção altamente treinada para o acolhimento premium.',
      rating: 5,
      date: 'há 2 dias',
      target: 'Clínica Health & Beauty'
    },
    {
      id: '2',
      author: 'Dr. Marcos Oliveira',
      role: 'owner',
      content: 'A Dra. Juliana demonstrou alto nível de profissionalismo e zelo com o espaço. Cumprimento rigoroso do protocolo de horários.',
      rating: 5,
      date: 'há 1 semana',
      target: 'Dra. Juliana Mendes'
    }
  ];

  const handleRating = (key: string, value: number) => {
    setRating(prev => ({ ...prev, [key]: value }));
  };

  const StarRating = ({ value, onSelect, label }: { value: number, onSelect?: (v: number) => void, label?: string }) => (
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={`cursor-pointer transition-all ${star <= value ? 'fill-blue-600 text-blue-600' : 'text-slate-200'}`}
            onClick={() => onSelect && onSelect(star)}
          />
        ))}
      </div>
    </div>
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsReviewing(false);
      setRating({});
      setComment('');
    }, 3000);
  };

  return (
    <section id="avaliacoes" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-12 md:mb-16">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4 leading-tight">Indicadores de <span className="text-blue-600">Excelência</span></h2>
            <p className="text-slate-500 text-sm md:text-base">Feedback técnico contínuo para garantir integridade operacional absoluta.</p>
          </div>
          
          <button 
            onClick={() => setIsReviewing(true)}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-600/10 active:scale-95"
          >
            <ShieldCheck size={18} />
            Nova Auditoria
          </button>
        </div>

        <div className="flex p-1 bg-slate-50 rounded-xl md:rounded-2xl w-full md:w-fit mb-8 md:mb-12 border border-slate-100 overflow-hidden">
          <button 
            onClick={() => setActiveTab('clinics')}
            className={`flex-1 md:flex-none px-4 md:px-8 py-3 font-bold text-xs md:text-sm rounded-lg md:rounded-xl transition-all ${activeTab === 'clinics' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
          >
            Infraestrutura
          </button>
          <button 
            onClick={() => setActiveTab('professionals')}
            className={`flex-1 md:flex-none px-4 md:px-8 py-3 font-bold text-xs md:text-sm rounded-lg md:rounded-xl transition-all ${activeTab === 'professionals' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
          >
            Conduta
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-10">
          {reviews
            .filter(r => (activeTab === 'clinics' ? r.role === 'professional' : r.role === 'owner'))
            .map((review) => (
              <div key={review.id} className="bg-slate-50 p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-slate-100 space-y-4 md:space-y-6 hover:bg-white hover:shadow-xl transition-all duration-500">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 border border-slate-100">
                      {review.role === 'professional' ? <User size={24} /> : <Building2 size={24} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm md:text-lg">{review.author}</h4>
                      <p className="text-[8px] md:text-[10px] text-blue-600 font-bold uppercase tracking-widest">
                        Auditado
                      </p>
                    </div>
                  </div>
                  <div className="bg-white px-2 py-1 md:px-3 md:py-1.5 rounded-full border border-slate-100 shadow-sm">
                    <StarRating value={review.rating} />
                  </div>
                </div>
                <p className="text-slate-600 italic leading-relaxed text-sm md:text-lg">"{review.content}"</p>
                <div className="pt-4 flex justify-between items-center text-[9px] md:text-[11px] text-slate-400 border-t border-slate-200/50 font-bold uppercase">
                  <span>Target: {review.target}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            ))}
        </div>

        {isReviewing && (
          <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6">
            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={() => setIsReviewing(false)} />
            <div className="bg-white rounded-t-3xl md:rounded-[2rem] w-full max-w-2xl relative z-10 shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
              <button 
                onClick={() => setIsReviewing(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-20 md:hidden"
              >
                <X size={24} />
              </button>
              
              {submitted ? (
                <div className="p-12 md:p-20 text-center space-y-6">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-100">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">Processado</h3>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto">Seus dados técnicos foram integrados ao ecossistema.</p>
                </div>
              ) : (
                <>
                  <div className="bg-slate-900 p-8 md:p-10 text-white relative">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold">Feedback Operacional</h3>
                    <p className="text-slate-400 text-xs md:text-sm mt-1">Alta conformidade e transparência.</p>
                  </div>
                  <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-6 md:space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {activeTab === 'clinics' ? (
                        <>
                          <StarRating label="Sanitização" value={rating.limpeza || 0} onSelect={(v) => handleRating('limpeza', v)} />
                          <StarRating label="Funcionalidade" value={rating.equipamentos || 0} onSelect={(v) => handleRating('equipamentos', v)} />
                          <StarRating label="Logística" value={rating.localizacao || 0} onSelect={(v) => handleRating('localizacao', v)} />
                        </>
                      ) : (
                        <>
                          <StarRating label="Assiduidade" value={rating.pontualidade || 0} onSelect={(v) => handleRating('pontualidade', v)} />
                          <StarRating label="Conduta" value={rating.profissionalismo || 0} onSelect={(v) => handleRating('profissionalismo', v)} />
                        </>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Notas Técnicas</label>
                      <textarea 
                        required
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Especifique detalhes relevantes..."
                        className="w-full h-24 md:h-32 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-blue-600 transition-all resize-none text-sm"
                      />
                    </div>

                    <div className="flex gap-4 justify-end">
                      <button 
                        type="button"
                        onClick={() => setIsReviewing(false)}
                        className="hidden md:block px-6 py-3 font-bold text-slate-400"
                      >
                        Cancelar
                      </button>
                      <button 
                        type="submit"
                        className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95"
                      >
                        Enviar
                        <Send size={16} />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewSection;
