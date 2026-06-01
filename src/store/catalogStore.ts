import { create } from 'zustand';
import type { Hotel, Attraction, ParkingLot } from '@/types';

interface CatalogState {
  hotels: Hotel[];
  attractions: Attraction[];
  parkingLots: ParkingLot[];
  setHotels: (hotels: Hotel[]) => void;
  setAttractions: (attractions: Attraction[]) => void;
  setParkingLots: (lots: ParkingLot[]) => void;
}

export const useCatalogStore = create<CatalogState>()((set) => ({
  hotels: [],
  attractions: [],
  parkingLots: [],
  setHotels: (hotels) => set({ hotels }),
  setAttractions: (attractions) => set({ attractions }),
  setParkingLots: (parkingLots) => set({ parkingLots }),
}));
