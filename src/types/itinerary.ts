export type ItineraryItemType = 'activity' | 'meal' | 'transport';

export interface ItineraryItem {
  id: string;
  name: string;
  type: ItineraryItemType;
  time: string;
  duration: string;
  location: string;
  cost: number;
  notes?: string;
}

export interface ItineraryDay {
  date: string;
  morning: ItineraryItem[];
  lunch: ItineraryItem;
  afternoon: ItineraryItem[];
  dinner: ItineraryItem;
  evening: ItineraryItem[];
}

export interface Itinerary {
  id: string;
  destination: string;
  days: ItineraryDay[];
}
