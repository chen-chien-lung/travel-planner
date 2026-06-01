import { useMemo } from 'react';
import { useTripStore } from '@/store/tripStore';
import { useCatalogStore } from '@/store/catalogStore';
import { computeCostEstimate } from '@/services/costService';
import { getAttractionsByIds } from '@/services/attractionService';

export function useCostEstimate() {
  const searchParams = useTripStore((s) => s.searchParams);
  const selectedHotelId = useTripStore((s) => s.selectedHotelId);
  const selectedAttractionIds = useTripStore((s) => s.selectedAttractionIds);
  const selectedParkingId = useTripStore((s) => s.selectedParkingId);
  const storedEstimate = useTripStore((s) => s.costEstimate);
  const hotels = useCatalogStore((s) => s.hotels);
  const attractions = useCatalogStore((s) => s.attractions);
  const parkingLots = useCatalogStore((s) => s.parkingLots);

  return useMemo(() => {
    if (!searchParams) return null;

    // Catalog is empty when a saved trip is loaded without re-fetching.
    // Fall back to the estimate that was stored when the trip was saved.
    if (hotels.length === 0 && attractions.length === 0 && storedEstimate) {
      return storedEstimate;
    }

    const hotel = hotels.find((h) => h.id === selectedHotelId) ?? null;
    const selectedAttractions = getAttractionsByIds(attractions, selectedAttractionIds);
    const parking = parkingLots.find((p) => p.id === selectedParkingId) ?? null;

    return computeCostEstimate(searchParams, hotel, selectedAttractions, parking);
  }, [searchParams, selectedHotelId, selectedAttractionIds, selectedParkingId, hotels, attractions, parkingLots, storedEstimate]);
}
