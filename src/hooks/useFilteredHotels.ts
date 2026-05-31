import { useMemo, useState } from 'react';
import { useHotelStore } from '@/store/hotelStore';
import { filterHotels, sortHotels, type HotelSortKey } from '@/services/hotelService';
import type { Hotel } from '@/types';

export function useFilteredHotels(hotelsData: Hotel[]) {
  const filters = useHotelStore((s) => s.filters);
  const [sortKey, setSortKey] = useState<HotelSortKey>('rating');

  const result = useMemo(
    () => sortHotels(filterHotels(hotelsData, filters), sortKey),
    [hotelsData, filters, sortKey]
  );

  return { hotels: result, sortKey, setSortKey };
}
