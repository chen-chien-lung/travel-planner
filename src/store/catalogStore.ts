import { create } from 'zustand';
import type { Hotel, Attraction } from '@/types';

interface CatalogState {
  hotels: Hotel[];
  attractions: Attraction[];
  setHotels: (hotels: Hotel[]) => void;
  setAttractions: (attractions: Attraction[]) => void;
}

export const useCatalogStore = create<CatalogState>()((set) => ({
  hotels: [],
  attractions: [],
  setHotels: (hotels) => set({ hotels }),
  setAttractions: (attractions) => set({ attractions }),
}));
