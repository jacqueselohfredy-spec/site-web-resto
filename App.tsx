
import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from './constants';
import MenuCard from './components/MenuCard';
import AIAssistant from './components/AIAssistant';
import { searchRestaurantInfo } from './services/geminiService';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchAIResult, setSearchAIResult] = useState<{content: string, sources: any[]} | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const LOGO_URL = "https://files.catbox.moe/6mzdyo.jpg";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setIsSearching(true);
    try {
      const result = await searchRestaurantInfo(searchTerm);
      setSearchAIResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen relative bg-[#fdfcff] text-violet-950">
      {/* Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-3 flex items-center justify-between ${
        scrolled ? 'bg-white/95 backdrop-blur-xl border-b border-violet-100 shadow-md' : 'bg-transparent'
      }`}>
        <div className="flex items-center gap-4 md:gap-10">
          <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src={LOGO_URL} 
              alt="Logo 2202" 
              className={`h-12 w-12 md:h-14 md:w-14 object-cover rounded-xl shadow-lg border-2 ${scrolled ? 'border-violet-100' : 'border-white/20'}`}
            />
            <h1 className={`text-xl md:text-2xl font-black tracking-tighter transition-colors ${scrolled ? 'text-violet-600' : 'text-white'}`}>
              BAR & RESTO <span className={scrolled ? 'text-violet-400' : 'text-violet-200'}>2202</span>
            </h1>
          </button>
          <nav className={`hidden xl:flex items-center gap-8 text-sm font-bold ${scrolled ? 'text-violet-900/70' : 'text-white/80'}`}>
            <button onClick={() => scrollToSection('menu')} className="hover:text-violet-500 transition-colors">Notre Carte</button>
            <button onClick={() => scrollToSection('specialites')} className="hover:text-violet-500 transition-colors">Spécialités</button>
            <button onClick={() => scrollToSection('bar')} className="hover:text-violet-500 transition-colors">Côté Bar</button>
            <button onClick={() => scrollToSection('reservation')} className="hover:text-violet-500 transition-colors">Réservations</button>
          </nav>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <form onSubmit={handleSearch} className="relative group hidden sm:block">
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Questions culinaires..."
              className={`rounded-full py-2 px-5 pl-11 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 w-44 md:w-64 transition-all border ${
                scrolled ? 'bg-violet-50 border-violet-100' : 'bg-white/10 border-white/20 text-white placeholder:text-white/50'
              }`}
            />
            <svg className={`absolute left-4 top-1/2 -translate-y-1/2 ${scrolled ? 'text-violet-400' : 'text-white/60'}`}
              xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </form>
          <button 
            onClick={() => scrollToSection('reservation')}
            className="bg-violet-600 text-white px-4 md:px-6 py-2 rounded-full text-sm font-black hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 uppercase tracking-widest"
          >
            Réserver
          </button>
        </div>
      </header>

      {/* Hero Section - Ambiance 2202 */}
      <section className="relative h-screen w-full overflow-hidden bg-violet-950">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover brightness-[0.4] saturate-[1.2]"
            alt="Ambiance Bar 2202"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdfcff] via-transparent to-black/20"></div>
        </div>

        <div className="relative h-full container mx-auto px-6 md:px-12 flex flex-col justify-center max-w-4xl">
          <div className="mb-6 flex items-center gap-4">
             <span className="bg-violet-600 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-xl">Amadahomé, Lomé</span>
             <div className="h-1 w-12 bg-violet-400 rounded-full"></div>
          </div>
          
          <p className="text-2xl md:text-4xl text-white mb-10 max-w-2xl font-bold drop-shadow-md leading-relaxed">
            Le <span className="text-violet-400">Restaurant & Bar 2202</span> vous accueille dans un cadre raffiné à Amadahomé. Gastronomie togolaise revisitée et cocktails d'exception.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button 
              onClick={() => scrollToSection('menu')}
              className="bg-white text-violet-900 px-10 md:px-14 py-4 md:py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-2xl"
            >
              VOIR LA CARTE
            </button>
            <div className="flex items-center gap-3 text-white font-bold bg-black/20 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
               <div className="w-10 h-10 rounded-full border-2 border-violet-400 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm.5-13H11v6l5.2 3.1.8-1.2-4.5-2.7V7z"/></svg>
               </div>
               <span className="text-sm">Ouvert 11h — 02h</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Sections */}
      <main className="relative -mt-32 space-y-24 pb-32">
        
        {/* IA Search UI */}
        {searchTerm && (
          <section className="container mx-auto px-6 md:px-12">
            <div className="bg-white border border-violet-100 rounded-[2.5rem] p-10 shadow-2xl shadow-violet-200/40">
              <h3 className="text-3xl font-black text-violet-900 mb-8 flex items-center gap-3">
                <span className="p-3 bg-violet-50 rounded-2xl text-violet-600">✨</span>
                Info Gastronomique : "{searchTerm}"
              </h3>
              {isSearching ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-violet-50 rounded-full w-3/4"></div>
                  <div className="h-4 bg-violet-50 rounded-full w-1/2"></div>
                </div>
              ) : (
                <div className="grid lg:grid-cols-3 gap-12">
                   <div className="lg:col-span-2 text-xl leading-relaxed text-violet-800 font-medium">
                     {searchAIResult?.content}
                   </div>
                   <div className="bg-violet-50 p-6 rounded-3xl">
                     <h4 className="font-bold text-violet-600 uppercase text-xs tracking-widest mb-4">Sources et Références</h4>
                     <div className="flex flex-col gap-2">
                       {searchAIResult?.sources.map((s, i) => (
                         <a key={i} href={s.uri} target="_blank" className="text-sm text-violet-400 hover:text-violet-700 font-bold"># {s.title}</a>
                       ))}
                     </div>
                   </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Menu Section */}
        <section id="menu" className="container mx-auto px-6 md:px-12 scroll-mt-28">
          <div id="specialites" className="flex justify-between items-end mb-10 scroll-mt-28">
            <div>
              <h2 className="text-4xl font-black text-violet-950 mb-2">Les Spécialités 2202</h2>
              <p className="text-violet-400 font-bold uppercase tracking-widest text-xs">Le meilleur d'Amadahomé dans votre assiette</p>
            </div>
            <div className="flex gap-2">
              <button className="p-3 border border-violet-100 rounded-full hover:bg-violet-50 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button className="p-3 bg-violet-600 text-white rounded-full hover:bg-violet-700 transition-colors shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-10 no-scrollbar">
            {MENU_ITEMS.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Côté Bar Section */}
        <section id="bar" className="container mx-auto px-6 md:px-12 scroll-mt-28">
          <div className="bg-violet-900 rounded-[4rem] p-12 md:p-24 text-white flex flex-col md:flex-row items-center gap-16 relative overflow-hidden">
             <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/40 to-transparent"></div>
             <div className="relative z-10 flex-1">
               <span className="text-violet-400 font-black tracking-[0.4em] uppercase text-sm mb-6 block">Ambiance Lounge</span>
               <h3 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Le Bar des Épicuriens.</h3>
               <p className="text-xl text-violet-100/80 mb-12 max-w-lg font-medium leading-relaxed">
                 Détendez-vous avec nos cocktails signatures et une sélection de spiritueux premium. Musique soft, lumières tamisées, le 2202 est votre nouveau QG à Lomé.
               </p>
               <button 
                onClick={() => scrollToSection('menu')}
                className="bg-white text-violet-900 px-12 py-5 rounded-2xl font-black text-lg hover:-translate-y-1 transition-all"
               >
                 DÉCOUVRIR LE BAR
               </button>
             </div>
             <div className="relative z-10 w-full md:w-[400px] aspect-square rounded-[3rem] overflow-hidden rotate-3 shadow-2xl border-8 border-white/10">
               <img src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Bar 2202" />
             </div>
          </div>
        </section>

        {/* Location & Contact */}
        <section id="reservation" className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center scroll-mt-28">
           <div className="space-y-8">
              <h3 className="text-4xl font-black text-violet-950 leading-tight">Nous trouver à <br/><span className="text-violet-600">Amadahomé</span></h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-violet-100 rounded-2xl text-violet-600 font-bold italic">2202</div>
                  <div>
                    <h4 className="font-bold text-lg text-violet-900">Adresse Exacte</h4>
                    <p className="text-violet-400 font-medium">Boulevard principal Amadahomé, Lomé - TOGO</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-violet-100 rounded-2xl text-violet-600">📞</div>
                  <div>
                    <h4 className="font-bold text-lg text-violet-900">Réservations Directes</h4>
                    <p className="text-violet-400 font-medium">+228 9X XX XX XX / +228 2X XX XX XX</p>
                  </div>
                </div>
              </div>
           </div>
           <div className="h-[400px] bg-violet-50 rounded-[3rem] border-2 border-dashed border-violet-200 flex items-center justify-center p-12 text-center">
              <div className="space-y-4">
                 <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-lg text-3xl">📍</div>
                 <h4 className="text-xl font-bold text-violet-900">Plan d'accès</h4>
                 <p className="text-violet-400 text-sm">À 200m après le carrefour Amadahomé en direction de Noépé.</p>
                 <button className="text-violet-600 font-black uppercase text-xs tracking-widest hover:underline">Ouvrir Google Maps</button>
              </div>
           </div>
        </section>
      </main>

      <footer className="bg-violet-50/30 border-t border-violet-100 pt-24 pb-12 px-6 md:px-12">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div className="flex items-center gap-4 mb-6">
               <img src={LOGO_URL} alt="Logo 2202" className="h-16 w-16 object-cover rounded-2xl shadow-xl border-2 border-white" />
               <h4 className="text-2xl font-black text-violet-900 tracking-tighter italic leading-none">RESTAURANT<br/>2202</h4>
            </div>
            <p className="text-sm font-medium text-violet-400 leading-relaxed">
              Plus qu'un restaurant, une expérience sensorielle au cœur de Lomé. Propulsé par l'IA culinaire de NovaStream.
            </p>
          </div>
          <div className="space-y-4 text-sm font-bold text-violet-800/60">
            <h5 className="text-violet-900 font-black text-xs uppercase mb-6 tracking-[0.2em]">Menu</h5>
            <button onClick={() => scrollToSection('menu')} className="block hover:text-violet-600 cursor-pointer text-left">Plats Togolais</button>
            <button onClick={() => scrollToSection('bar')} className="block hover:text-violet-600 cursor-pointer text-left">Bar & Lounge</button>
            <button onClick={() => scrollToSection('reservation')} className="block hover:text-violet-600 cursor-pointer text-left">Privatisation</button>
          </div>
          <div className="space-y-4 text-sm font-bold text-violet-800/60">
            <h5 className="text-violet-900 font-black text-xs uppercase mb-6 tracking-[0.2em]">Horaires</h5>
            <p>Lun - Jeu : 11h00 - 01h00</p>
            <p>Ven - Dim : 11h00 - 04h00</p>
            <p className="text-violet-600 font-black">Happy Hour : 18h - 20h</p>
          </div>
          <div className="space-y-4 text-sm font-bold text-violet-800/60">
            <h5 className="text-violet-900 font-black text-xs uppercase mb-6 tracking-[0.2em]">Légal</h5>
            <p className="hover:text-violet-600 cursor-pointer">Conditions</p>
            <p className="hover:text-violet-600 cursor-pointer">Hygiène</p>
            <p className="hover:text-violet-600 cursor-pointer">Lomé, Amadahomé</p>
          </div>
        </div>
        <div className="container mx-auto mt-20 pt-8 border-t border-violet-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-violet-300 text-center">
          <span>&copy; 2024 RESTAURANT & BAR 2202 LOMÉ. TOUS DROITS RÉSERVÉS.</span>
          <div className="flex gap-6">
             <span className="cursor-pointer hover:text-violet-500">FACEBOOK</span>
             <span className="cursor-pointer hover:text-violet-500">INSTAGRAM</span>
             <span className="cursor-pointer hover:text-violet-500">TIKTOK</span>
          </div>
        </div>
      </footer>

      {/* Maître d'Hôtel IA */}
      <AIAssistant />
    </div>
  );
};

export default App;
