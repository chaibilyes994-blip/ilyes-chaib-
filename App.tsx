
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Phone, 
  Menu, 
  X, 
  Droplets, 
  Star,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA } from './constants';
import PriceComparator from './components/PriceComparator';
import Chatbot from './components/Chatbot';
import BookingSystem from './components/BookingSystem';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState<'home' | 'booking'>('home');

  const navigateToBooking = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setView('booking');
    window.scrollTo(0,0);
  };

  const navigateToHome = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setView('home');
    window.scrollTo(0,0);
  };

  const HomeContent = () => (
    <>
      <section className="relative pt-20 pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full font-bold text-xs uppercase tracking-widest mb-8 border border-blue-100">
              <ShieldCheck size={14} /> Garantie Décennale Fontana
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-8">
              La Plomberie Parisienne, <span className="text-blue-600">enfin simplifiée.</span>
            </h1>
            <p className="text-slate-500 text-lg md:text-2xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-medium">
              Dépannage FONTANA en moins d'une heure. 75/94. Tarifs transparents et techniciens certifiés.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={navigateToBooking}
                className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-[24px] font-black text-lg hover:bg-blue-700 hover:scale-105 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-2"
              >
                Réserver en 30s <Calendar size={24} />
              </button>
              <div className="flex flex-col items-center sm:items-start gap-1">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <span className="text-sm font-bold text-slate-800">4.9/5 sur Google Maps</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="absolute -inset-10 bg-blue-400/10 blur-[100px] rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop" 
              alt="Expert Plombier Fontana" 
              className="relative rounded-[60px] shadow-2xl w-full max-w-[600px] mx-auto border-[12px] border-white object-cover aspect-square"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl flex items-center gap-4 animate-bounce duration-[3000ms]">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-slate-400">Prochaine intervention</p>
                <p className="text-lg font-black text-slate-900">Sous 1 Heure</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-white border-y border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 uppercase">L'Excellence Fontana.</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto font-medium mb-16">Chaque intervention est traitée avec la rigueur d'un expert et la transparence d'un partenaire.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_DATA.map((service) => (
              <div 
                key={service.id} 
                onClick={navigateToBooking}
                className="group p-8 bg-slate-50 rounded-[40px] hover:bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer border border-transparent hover:border-slate-100"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-8 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Droplets size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <button className="flex items-center gap-2 text-sm font-black opacity-0 group-hover:opacity-100 transition-opacity">
                  Réserver <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PriceComparator onBookingClick={navigateToBooking} />
    </>
  );

  return (
    <div className="min-h-screen bg-[#f9fafb] selection:bg-blue-100 selection:text-blue-600">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 apple-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={navigateToHome}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-transform shadow-lg shadow-blue-200">
              <Droplets size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">FONTANA</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#services" onClick={navigateToHome} className="text-sm font-bold hover:text-blue-600 transition-colors">Services</a>
            <a href="#tarifs" onClick={navigateToHome} className="text-sm font-bold hover:text-blue-600 transition-colors">Tarifs</a>
            <button 
              onClick={navigateToBooking}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-full font-black text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-200"
            >
              Prendre RDV
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 p-6 space-y-4 animate-in fade-in slide-in-from-top-4">
            <a href="#services" onClick={() => { navigateToHome(); setIsMenuOpen(false); }} className="block text-lg font-bold">Services</a>
            <button 
              onClick={() => { navigateToBooking(); setIsMenuOpen(false); }}
              className="flex items-center justify-center gap-2 w-full py-4 bg-blue-600 text-white rounded-2xl font-black"
            >
              <Calendar size={20} /> RÉSERVER EN LIGNE
            </button>
            <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="flex items-center justify-center gap-2 w-full py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-tighter">
              <Phone size={20} /> URGENCE 24/7
            </a>
          </div>
        )}
      </nav>

      <main className="pt-20">
        {view === 'home' ? <HomeContent /> : <BookingSystem onBack={navigateToHome} />}
      </main>

      <footer className="bg-white pt-24 pb-32 md:pb-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                  <Droplets size={20} />
                </div>
                <span className="text-xl font-black tracking-tighter uppercase">FONTANA</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed font-medium">
                {COMPANY_INFO.address}<br />
                Expertise Fontana certifiée pour tout Paris et le Val-de-Marne.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Navigation</h4>
              <ul className="space-y-4 font-bold text-slate-600">
                <li><button onClick={navigateToHome} className="hover:text-blue-600 transition-colors">Accueil</button></li>
                <li><button onClick={navigateToBooking} className="hover:text-blue-600 transition-colors">Réserver</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-400">Contact</h4>
              <ul className="space-y-4 font-bold text-slate-600">
                <li><a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-blue-600 font-black">{COMPANY_INFO.phone}</a></li>
                <li className="text-sm lowercase">{COMPANY_INFO.email}</li>
              </ul>
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 font-bold uppercase tracking-wider">
            © 2026 FONTANA. SIRET EN COURS. DESIGN STARTUP.
          </p>
        </div>
      </footer>

      <WhatsAppButton />
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <a 
          href={`tel:${COMPANY_INFO.phoneRaw}`} 
          className="flex items-center justify-center gap-3 w-full py-5 bg-red-600 text-white rounded-[24px] font-black text-xl shadow-2xl shadow-red-200"
        >
          <Phone size={24} fill="white" /> URGENCE 1H
        </a>
      </div>
      <Chatbot />
    </div>
  );
};

export default App;
