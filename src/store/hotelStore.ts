import { create } from 'zustand';
import type { HotelFilters, HotelType } from '@/types';

const DEFAULT_FILTERS: HotelFilters = {
  priceRange: [0, 600],
  starRatings: [],
  hotelTypes: [],
  hasParking: false,
  breakfastIncluded: false,
  familyFriendly: false,
};

interface HotelStoreState {
  filters: HotelFilters;
  setFilters: (filters: Partial<HotelFilters>) => void;
  toggleStarRating: (star: number) => void;
  toggleHotelType: (type: HotelType) => void;
  resetFilters: () => void;
}

export const useHotelStore = create<HotelStoreState>()((set) => ({
  filters: DEFAULT_FILTERS,

  setFilters: (partial) =>
    set((state) => ({ filters: { ...state.filters, ...partial } })),

  toggleStarRating: (star) =>
    set((state) => {
      const already = state.filters.starRatings.includes(star);
      return {
        filters: {
          ...state.filters,
          starRatings: already
            ? state.filters.starRatings.filter((s) => s !== star)
            : [...state.filters.starRatings, star],
        },
      };
    }),

  toggleHotelType: (type) =>
    set((state) => {
      const already = state.filters.hotelTypes.includes(type);
      return {
        filters: {
          ...state.filters,
          hotelTypes: already
            ? state.filters.hotelTypes.filter((t) => t !== type)
            : [...state.filters.hotelTypes, type],
        },
      };
    }),

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}));
