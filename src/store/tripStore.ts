import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TripSearch, CostEstimate, SavedTrip } from '@/types';

interface TripState {
  searchParams: TripSearch | null;
  selectedHotelId: string | null;
  selectedAttractionIds: string[];
  selectedItineraryId: string | null;
  selectedParkingId: string | null;
  costEstimate: CostEstimate | null;
  savedTrips: SavedTrip[];

  setSearch: (params: TripSearch) => void;
  setHotel: (hotelId: string | null) => void;
  toggleAttraction: (attractionId: string) => void;
  setItinerary: (itineraryId: string | null) => void;
  setParking: (parkingId: string | null) => void;
  setCostEstimate: (estimate: CostEstimate) => void;
  saveTrip: (trip: SavedTrip) => void;
  deleteTrip: (tripId: string) => void;
  loadTrip: (trip: SavedTrip) => void;
  resetTrip: () => void;
}

const defaultState = {
  searchParams: null,
  selectedHotelId: null,
  selectedAttractionIds: [],
  selectedItineraryId: null,
  selectedParkingId: null,
  costEstimate: null,
};

export const useTripStore = create<TripState>()(
  persist(
    (set) => ({
      ...defaultState,
      savedTrips: [],

      setSearch: (params) =>
        set({
          searchParams: params,
          selectedHotelId: null,
          selectedAttractionIds: [],
          selectedItineraryId: null,
          selectedParkingId: null,
          costEstimate: null,
        }),

      setHotel: (hotelId) => set({ selectedHotelId: hotelId }),

      toggleAttraction: (attractionId) =>
        set((state) => {
          const already = state.selectedAttractionIds.includes(attractionId);
          return {
            selectedAttractionIds: already
              ? state.selectedAttractionIds.filter((id) => id !== attractionId)
              : [...state.selectedAttractionIds, attractionId],
          };
        }),

      setItinerary: (itineraryId) => set({ selectedItineraryId: itineraryId }),

      setParking: (parkingId) => set({ selectedParkingId: parkingId }),

      setCostEstimate: (estimate) => set({ costEstimate: estimate }),

      saveTrip: (trip) =>
        set((state) => ({
          savedTrips: [trip, ...state.savedTrips.filter((t) => t.id !== trip.id)],
        })),

      deleteTrip: (tripId) =>
        set((state) => ({
          savedTrips: state.savedTrips.filter((t) => t.id !== tripId),
        })),

      loadTrip: (trip) =>
        set({
          searchParams: trip.search,
          selectedHotelId: trip.selectedHotelId,
          selectedAttractionIds: trip.selectedAttractionIds,
          selectedItineraryId: trip.itineraryId,
          selectedParkingId: trip.selectedParkingId,
          costEstimate: trip.costEstimate,
        }),

      resetTrip: () => set(defaultState),
    }),
    {
      name: 'travel-planner-trips',
      partialize: (state) => ({ savedTrips: state.savedTrips }),
    }
  )
);
