import { useEffect, useState } from 'react';
import { useCatalogStore } from '@/store/catalogStore';
import { searchHotels } from '@/services/googlePlacesService';

export function useHotels(destination: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hotels = useCatalogStore((s) => s.hotels);
  const setHotels = useCatalogStore((s) => s.setHotels);

  useEffect(() => {
    if (!destination) return;
    setLoading(true);
    setError(null);
    searchHotels(destination)
      .then(setHotels)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [destination, setHotels]);

  return { hotels, loading, error };
}
