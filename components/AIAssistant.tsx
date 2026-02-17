
import React, { useState } from 'react';
import { getMenuRecommendations } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [desire, setDesire] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desire.trim()) return;
    setLoading(true);
    try {
      const recs = await getMenuRecommendations(desire);
      setRecommendations(recs);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-violet-600 text-white p-5 rounded-[2rem] shadow-2xl shadow-violet-400/50 hover:scale-110 hover:bg-violet-700 transition-all flex items-center gap-3"
      >
        <span className="text-xl">✨</span>
        <span className="font-black text-sm uppercase tracking-widest hidden md:block">Maître d'Hôtel IA</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-violet-950/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden border border-violet-100 shadow-[0_40px_80px_-15px_rgba(124,58,237,0.4)] flex flex-col max-h-[85vh]">
            <div className="p-8 border-b border-violet-50 flex justify-between items-center bg-violet-50/50">
              <h2 className="text-2xl font-black flex items-center gap-3 text-violet-900">
                <span className="w-3 h-3 rounded-full bg-violet-500 animate-bounce"></span>
                Concierge Culinaire 2202
              </h2>
              <button onClick={() => setIsOpen(false)} className="text-violet-300 hover:text-violet-600 transition-colors p-2 hover:bg-white rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-white">
              {recommendations.length === 0 ? (
                <div className="text-center py-16 space-y-6">
                  <div className="w-24 h-24 bg-violet-50 rounded-[2rem] flex items-center justify-center mx-auto border-2 border-dashed border-violet-200">
                     <span className="text-4xl">🥘</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-violet-950 font-black text-2xl tracking-tight">"Bienvenue au 2202, que désirez-vous ?"</p>
                    <p className="text-sm text-violet-400 max-w-sm mx-auto font-medium">Je peux vous conseiller selon votre faim. Dites-moi : "Quelque chose de pimenté" ou "Un cocktail rafraîchissant sans alcool".</p>
                  </div>
                </div>
              ) : (
                <div className="grid gap-6">
                  {recommendations.map((rec, i) => (
                    <div key={i} className="bg-violet-50/30 p-6 rounded-3xl border border-violet-100 hover:border-violet-300 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-black text-violet-800">{rec.dish}</h3>
                        <span className="text-[10px] bg-white text-violet-600 px-3 py-1 rounded-full font-black border border-violet-100 uppercase tracking-widest">Suggéré</span>
                      </div>
                      <p className="text-violet-900 mb-4 leading-relaxed font-medium italic">"{rec.description}"</p>
                      <div className="grid grid-cols-2 gap-4">
                         <div className="p-4 bg-white rounded-2xl border border-violet-50">
                           <span className="text-[9px] font-black text-violet-400 uppercase block mb-1">Accompagnement</span>
                           <p className="text-sm font-bold text-violet-700">{rec.pairing}</p>
                         </div>
                         <div className="p-4 bg-violet-600 text-white rounded-2xl">
                           <span className="text-[9px] font-black text-violet-200 uppercase block mb-1">Pourquoi ?</span>
                           <p className="text-xs leading-tight font-medium">{rec.reasoning}</p>
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleAsk} className="p-8 border-t border-violet-50 bg-violet-50/20">
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={desire}
                  onChange={(e) => setDesire(e.target.value)}
                  placeholder="Ex: J'ai très faim, je veux une spécialité locale..."
                  className="flex-1 bg-white border border-violet-200 rounded-2xl px-6 py-4 text-violet-900 focus:outline-none focus:ring-4 focus:ring-violet-500/10 transition-all font-medium"
                />
                <button 
                  disabled={loading}
                  className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-2xl font-black transition-all disabled:opacity-50 shadow-xl shadow-violet-200"
                >
                  {loading ? '...' : 'CONSEILLE-MOI'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
