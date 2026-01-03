
import React, { useState } from 'react';
import { Calendar, Clock, ChevronLeft, CheckCircle, ArrowRight, Phone } from 'lucide-react';
import { MOCK_BOOKING_DAYS, CONTACT_PHONE_RAW } from '../constants';
import { BookingDay, TimeSlot } from '../types';

interface BookingPageProps {
  onBack: () => void;
}

const BookingPage: React.FC<BookingPageProps> = ({ onBack }) => {
  const [selectedDay, setSelectedDay] = useState<BookingDay>(MOCK_BOOKING_DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [formData, setFormData] = useState({ name: '', address: '', problem: '' });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <div className="min-h-[80vh] flex flex-items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
        <div className="max-w-md w-full bg-white rounded-[48px] shadow-2xl p-12 text-center border border-slate-100">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-black mb-4 uppercase">C'est validé !</h2>
          <p className="text-slate-500 mb-8 font-medium">
            Votre rendez-vous pour le <span className="text-blue-600 font-bold">{selectedDay.date} à {selectedSlot?.time}</span> est confirmé. Un technicien Fontana vous contactera dans quelques minutes.
          </p>
          <button 
            onClick={onBack}
            className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-black text-lg hover:bg-blue-700 transition-all"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in slide-in-from-bottom-8 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold mb-12 transition-colors"
      >
        <ChevronLeft size={20} /> Retour
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left: Day/Time Selection */}
        <div className="lg:col-span-3">
          <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter">Réserver un <span className="text-blue-600">Pro.</span></h1>
          <p className="text-slate-500 mb-10 font-medium">Choisissez une date et un créneau disponible pour votre intervention.</p>

          {/* Day Selector */}
          <div className="flex gap-4 overflow-x-auto pb-6 mb-10 no-scrollbar">
            {MOCK_BOOKING_DAYS.map((day) => (
              <button
                key={day.date}
                onClick={() => { setSelectedDay(day); setSelectedSlot(null); }}
                className={`flex-shrink-0 w-24 p-6 rounded-[24px] border-2 transition-all flex flex-col items-center gap-2 ${
                  selectedDay.date === day.date 
                  ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-lg shadow-blue-100 scale-105' 
                  : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'
                }`}
              >
                <span className="text-xs font-black uppercase tracking-widest">{day.dayName}</span>
                <span className="text-lg font-black">{day.date}</span>
              </button>
            ))}
          </div>

          {/* Slot Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {selectedDay.slots.map((slot) => (
              <button
                key={slot.time}
                disabled={!slot.available}
                onClick={() => setSelectedSlot(slot)}
                className={`py-4 rounded-2xl text-sm font-black transition-all border-2 flex items-center justify-center gap-2 ${
                  !slot.available 
                    ? 'bg-slate-50 border-slate-50 text-slate-300 cursor-not-allowed line-through' 
                    : selectedSlot?.time === slot.time
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg'
                      : 'bg-white border-slate-100 text-slate-600 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                <Clock size={14} /> {slot.time}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info Form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-[40px] shadow-xl border border-slate-100 sticky top-24">
            <h3 className="text-xl font-black mb-6 uppercase">Détails de l'intervention</h3>
            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Nom complet</label>
                <input 
                  required
                  type="text" 
                  placeholder="Jean Dupont"
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Adresse à Paris</label>
                <input 
                  required
                  type="text" 
                  placeholder="12 rue de Rivoli, 75001"
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Problème rencontré</label>
                <textarea 
                  required
                  placeholder="Ex: Fuite sous l'évier..."
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium h-24"
                  value={formData.problem}
                  onChange={(e) => setFormData({...formData, problem: e.target.value})}
                ></textarea>
              </div>
              
              <div className="pt-4 border-t border-slate-50 mt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm font-bold text-slate-400">Total estimé</span>
                  <span className="text-2xl font-black text-blue-600">45€*</span>
                </div>
                <button 
                  type="submit"
                  disabled={!selectedSlot}
                  className="w-full py-5 bg-blue-600 text-white rounded-[24px] font-black text-lg hover:bg-blue-700 disabled:opacity-50 disabled:grayscale transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200"
                >
                  Confirmer le RDV <ArrowRight size={20} />
                </button>
                <p className="text-[10px] text-center text-slate-400 mt-4 uppercase font-bold tracking-tighter">
                  *Hors pièces, base déplacement Fontana
                </p>
              </div>
            </form>
          </div>
          
          <div className="mt-8 p-6 bg-red-50 rounded-[32px] border border-red-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-xs font-black uppercase text-red-600">Urgence ?</p>
              <a href={`tel:${CONTACT_PHONE_RAW}`} className="text-lg font-black text-slate-900 hover:underline">Appelez-nous 24/7</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
