
export interface PricingItem {
  id: string;
  label: string;
  marketPrice: string;
  ourPrice: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tag?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingDay {
  date: string;
  dayName: string;
  slots: TimeSlot[];
}
