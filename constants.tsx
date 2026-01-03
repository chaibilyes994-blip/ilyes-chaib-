
import React from 'react';
import { 
  Zap, 
  Droplets, 
  Wrench, 
  ShieldCheck, 
  Search, 
  Clock, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import { PricingItem, ServiceItem, BookingDay } from './types';

export const COMPANY_INFO = {
  name: "FONTANA",
  address: "13 Rue Henri Robert, 94500 Champigny-sur-Marne",
  interventionTime: "1 Heure",
  email: "plombierfontana@gmail.com",
  phone: "06 52 62 46 32",
  phoneRaw: "0652624632",
  whatsapp: "33652624632"
};

export const PRICING_DATA: PricingItem[] = [
  {
    id: "travel",
    label: "Frais de déplacement",
    marketPrice: "50€",
    ourPrice: "45€",
    description: "Partout dans Paris et le Val-de-Marne (94)"
  },
  {
    id: "hourly",
    label: "Taux horaire (Main d'œuvre)",
    marketPrice: "70€",
    ourPrice: "63€",
    description: "Expertise certifiée, facturation à la minute"
  },
  {
    id: "unclog",
    label: "Débouchage classique",
    marketPrice: "150€",
    ourPrice: "135€",
    description: "Évier, lavabo ou douche (hors colonne)"
  },
  {
    id: "leak",
    label: "Recherche de fuite (Base)",
    marketPrice: "300€",
    ourPrice: "270€",
    description: "Technologie acoustique ou thermique"
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "emergency",
    title: "Dépannage Urgence",
    description: "Intervention sous 1h pour fuites majeures et dégâts des eaux.",
    icon: "zap",
    tag: "1 Heure"
  },
  {
    id: "renovation",
    title: "Rénovation & Neuf",
    description: "Installation complète de salles de bains et cuisines modernes.",
    icon: "wrench"
  },
  {
    id: "leak-detection",
    title: "Recherche de fuite",
    description: "Détection non-destructive avec caméras thermiques.",
    icon: "search"
  },
  {
    id: "unclogging",
    title: "Débouchage",
    description: "Curage et débouchage haute pression de vos canalisations.",
    icon: "droplets"
  }
];

export const MOCK_BOOKING_DAYS: BookingDay[] = [
  {
    date: "24 Mai",
    dayName: "Lun",
    slots: [
      { time: "02:00", available: true }, // Urgence
      { time: "08:00", available: false },
      { time: "10:00", available: true },
      { time: "14:00", available: true },
      { time: "16:00", available: true },
      { time: "23:00", available: true }, // Urgence
    ]
  },
  {
    date: "25 Mai",
    dayName: "Mar",
    slots: [
      { time: "09:00", available: true },
      { time: "11:00", available: false },
      { time: "15:00", available: true },
      { time: "17:00", available: true },
      { time: "22:30", available: true }, // Urgence
    ]
  },
  {
    date: "26 Mai",
    dayName: "Mer",
    slots: [
      { time: "08:00", available: true },
      { time: "10:00", available: true },
      { time: "14:00", available: true },
      { time: "16:00", available: false },
    ]
  }
];

export const CONTACT_PHONE = COMPANY_INFO.phone;
export const CONTACT_PHONE_RAW = COMPANY_INFO.phoneRaw;
export const CONTACT_EMAIL = COMPANY_INFO.email;
