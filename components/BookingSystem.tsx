
import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Clock, 
  ChevronLeft, 
  CheckCircle, 
  ArrowRight, 
  Phone, 
  MapPin, 
  Zap, 
  ShieldCheck,
  Wrench,
  Droplets,
  Search
} from 'lucide-react';
import { MOCK_BOOKING_DAYS, COMPANY_INFO, SERVICES_DATA } from '../constants';
import { BookingDay, TimeSlot, ServiceItem } from '../types';

interface BookingSystemProps {
  onBack: () => void;
}

type Step = 'problem' | 'slot' | 'contact';

const BookingSystem: React.FC<BookingSystemProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState<Step>('problem');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedDay, setSelectedDay] = useState<BookingDay>(MOCK_BOOKING_DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [formData, setFormData] = useState({ name: '', address: '', zip: '', phone: '' });
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isEligibleForFastIntervention = useMemo(() => {
    return formData.zip.startsWith('75') || formData.zip.startsWith('94');
  }, [formData.zip]);

  const isEmergencySlot = (time: string) => {
    const hour = parseInt(time.split(':')[0]);
    return hour >= 22 || hour < 7;
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
        <div className="max-w-2xl w-full bg-white rounded-[40px] shadow-2xl p-8 md:p-12 text-center border border-slate-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">Réservation Confirmée</h2>
          <div className="bg-slate-50 p-6 rounded-3xl mb-8 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400 font-bold uppercase tracking-widest">Service</span>
              <span className="font-bold">{selectedService?.title}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400 font-bold uppercase tracking-widest">Date & Heure</span>
              <span className="font-bold text-blue-600">{selectedDay.date} à {selectedSlot?.time}</span>
            </div>
            <div className="flex justify-between text-sm pt-3 border-t border-slate-200">
              <span className="text-slate-400 font-bold uppercase tracking-widest">Prix Marché</span>
              <span className="text-slate-400 line-through">150€</span>
            </div>
            <div className="flex justify-between text-lg">
              <span className="font-black uppercase tracking-tighter">Tarif FONTANA</span>
              <span className="font-black text-green-600">135€</span>
            </div>
          </div>
          <p className="text-slate-500 mb-8 font-medium">
            Un technicien Fontana vous rappellera au <span className="text-slate-900 font-bold">{formData.phone}</span> dans les 15 minutes pour confirmer les détails de l'accès.
          </p>
          <button 
            onClick={onBack}
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-black transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in slide-in-from-bottom-8 duration-500">
      {/* Stepper Header */}
      <div className="flex items-center justify-between mb-12">
        <button onClick={onBack} className="p-3 bg-white rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors shadow-sm">
          <ChevronLeft size={24} />
        </button>
        <div className="flex items-center gap-3">
          {[
            { id: 'problem', label: 'Problème' },
            { id: 'slot', label: 'Créneau' },
            { id: 'contact', label: 'Contact' }
          ].map((s, idx) => (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${
                  currentStep === s.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400'
                }`}>
                  {idx + 1}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  currentStep === s.id ? 'text-blue-600' : 'text-slate-300'
                }`}>{s.label}</span>
              </div>
              {idx < 2 && <div className="w-8 h-[2px] bg-slate-100 mb-4" />}
            </React.Fragment>
          ))}
        </div>
        <div className="w-12 h-12" /> {/* Spacer for balance */}
      </div>

      {/* Step 1: Problem Selection */}
      {currentStep === 'problem' && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Quel est le <span className="text-blue-600">souci ?</span></h2>
          <p className="text-slate-500 mb-10 font-medium">Sélectionnez la catégorie de votre panne pour adapter l'outillage.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                onClick={() => { setSelectedService(service); setCurrentStep('slot'); }}
                className="group p-6 bg-white border border-slate-100 rounded-[32px] text-left hover:border-blue-600 hover:shadow-xl hover:shadow-blue-50/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {service.icon === 'zap' && <Zap size={24} />}
                  {service.icon === 'wrench' && <Wrench size={24} />}
                  {service.icon === 'search' && <Search size={24} />}
                  {service.icon === 'droplets' && <Droplets size={24} />}
                </div>
                <h3 className="text-xl font-bold mb-2 uppercase">{service.title}</h3>
                <p className="text-sm text-slate-400 font-medium leading-relaxed">{service.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Slot Selection */}
      {currentStep === 'slot' && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Quand <span className="text-blue-600">venir ?</span></h2>
            <button onClick={() => setCurrentStep('problem')} className="text-sm font-bold text-slate-400 hover:text-slate-900 underline">Changer de service</button>
          </div>
          
          {/* CRITICAL: Added py-4 and adjusted padding to prevent clipping of the selected state's border/scale effect */}
          <div className="flex gap-4 overflow-x-auto py-6 px-2 -mx-2 mb-8 no-scrollbar scroll-smooth">
            {MOCK_BOOKING_DAYS.map((day) => (
              <button
                key={day.date}
                onClick={() => { setSelectedDay(day); setSelectedSlot(null); }}
                className={`flex-shrink-0 w-32 p-6 rounded-[32px] border-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 ${
                  selectedDay.date === day.date 
                  ? 'border-blue-600 bg-blue-50/50 text-blue-600 shadow-xl shadow-blue-100 scale-105 z-10' 
                  : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200 hover:text-slate-600'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">{day.dayName}</span>
                <span className="text-2xl font-black leading-none">{day.date.split(' ')[0]}</span>
                <span className="text-[10px] font-bold uppercase mt-1">{day.date.split(' ')[1]}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {selectedDay.slots.map((slot) => {
              const emergency = isEmergencySlot(slot.time);
              return (
                <button
                  key={slot.time}
                  disabled={!slot.available}
                  onClick={() => setSelectedSlot(slot)}
                  className={`relative p-5 rounded-2xl text-sm font-black transition-all duration-200 border-2 flex flex-col items-center justify-center gap-1 min-h-[85px] ${
                    !slot.available 
                      ? 'bg-slate-50 border-slate-50 text-slate-300 cursor-not-allowed' 
                      : selectedSlot?.time === slot.time
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200 scale-[1.03]'
                        : emergency 
                          ? 'bg-white border-red-100 text-red-600 hover:border-red-600 hover:bg-red-50/30'
                          : 'bg-white border-slate-100 text-slate-600 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50/30'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {emergency && <Zap size={14} className="fill-current" />}
                    <span className={!slot.available ? "line-through opacity-50" : ""}>{slot.time}</span>
                  </div>
                  {emergency && <span className="text-[9px] uppercase font-black opacity-80 tracking-tighter">Urgence (Nuit)</span>}
                </button>
              );
            })}
          </div>

          <div className="mt-12 flex justify-end">
            <button 
              disabled={!selectedSlot}
              onClick={() => setCurrentStep('contact')}
              className="w-full sm:w-auto px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 hover:shadow-2xl disabled:opacity-50 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-200 active:scale-95"
            >
              Étape Suivante <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact & Address */}
      {currentStep === 'contact' && (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8">Vos <span className="text-blue-600">coordonnées.</span></h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Nom complet</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Jean Dupont"
                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold placeholder:text-slate-300"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Téléphone</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="06 XX XX XX XX"
                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold placeholder:text-slate-300"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Code Postal</label>
                <div className="relative">
                  <input 
                    required
                    type="text" 
                    placeholder="75001"
                    maxLength={5}
                    className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold placeholder:text-slate-300"
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  />
                  {isEligibleForFastIntervention && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase border border-green-100">
                      <Zap size={10} fill="currentColor" /> Garantie 1h
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Adresse précise</label>
                <input 
                  required
                  type="text" 
                  placeholder="12 rue de Rivoli, Esc B, 3e étage"
                  className="w-full px-5 py-4 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold placeholder:text-slate-300"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-2xl space-y-6">
                <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                  <ShieldCheck className="text-blue-500" /> Récapitulatif
                </h3>
                <div className="space-y-4 text-sm font-medium">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Date</span>
                    <span className="text-white">{selectedDay.date} à {selectedSlot?.time}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Intervention</span>
                    <span className="text-white">Sous {COMPANY_INFO.interventionTime}</span>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Moyenne Marché</span>
                    <span className="text-slate-500 line-through">150.00€</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] block uppercase font-black text-blue-500 tracking-widest">Total Fontana</span>
                      <span className="text-3xl font-black">135.00€</span>
                    </div>
                    <span className="bg-green-500/10 text-green-500 px-2 py-1 rounded-lg text-[10px] font-black uppercase">-10%</span>
                  </div>
                </div>

                <button 
                  onClick={handleBooking}
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 mt-4 active:scale-95"
                >
                  Confirmer le RDV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSystem;
