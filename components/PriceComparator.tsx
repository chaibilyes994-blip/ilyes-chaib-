
import React from 'react';
import { PRICING_DATA, CONTACT_PHONE_RAW } from '../constants';
// Fix: Added missing Phone icon to imports from lucide-react
import { TrendingDown, ArrowRight, Calendar, Phone } from 'lucide-react';

interface PriceComparatorProps {
  onBookingClick: () => void;
}

const PriceComparator: React.FC<PriceComparatorProps> = ({ onBookingClick }) => {
  return (
    <section id="tarifs" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
          Transparence <span className="text-blue-600">Totale</span>.
        </h2>
        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          Nous avons automatisé nos processus FONTANA pour vous offrir des tarifs 10% inférieurs à la moyenne parisienne 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRICING_DATA.map((item) => (
          <div key={item.id} className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <TrendingDown size={24} />
              </div>
              <span className="bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full">
                Économie Fontana
              </span>
            </div>
            
            <h3 className="font-bold text-lg mb-2 leading-tight h-14">{item.label}</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-sm text-slate-400">
                <span>Marché Paris 2026</span>
                <span className="line-through">{item.marketPrice}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Notre Tarif</span>
                <span className="text-3xl font-black text-blue-600">{item.ourPrice}</span>
              </div>
            </div>

            <p className="text-sm text-slate-500 mb-6 min-h-[40px]">
              {item.description}
            </p>

            <button 
              onClick={onBookingClick}
              className="w-full flex items-center justify-center gap-2 py-3 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold rounded-2xl transition-colors text-sm group"
            >
              Réserver ce tarif <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 md:p-10 bg-blue-600 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold mb-2">Un projet de grande envergure ?</h3>
          <p className="text-blue-100">Obtenez un devis Fontana personnalisé en moins de 24h pour vos rénovations.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onBookingClick}
            className="whitespace-nowrap px-8 py-4 bg-white text-blue-600 font-black rounded-full hover:bg-blue-50 transition-colors shadow-lg shadow-blue-900/20 flex items-center gap-2"
          >
            <Calendar size={20} /> Réserver RDV
          </button>
          <a 
            href={`tel:${CONTACT_PHONE_RAW}`}
            className="whitespace-nowrap px-8 py-4 bg-blue-700 text-white font-black rounded-full hover:bg-blue-800 transition-colors flex items-center gap-2"
          >
            <Phone size={20} /> Appeler
          </a>
        </div>
      </div>
    </section>
  );
};

export default PriceComparator;
