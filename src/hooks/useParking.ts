import { useEffect, useState } from 'react';
import { useCatalogStore } from '@/store/catalogStore';
import { searchParking } from '@/services/googlePlacesService';

export function useParking(destination: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const parkingLots = useCatalogStore((s) => s.parkingLots);
  const setParkingLots = useCatalogStore((s) => s.setParkingLots);

  useEffect(() => {
    if (!destination) return;
    setLoading(true);
    setError(null);
    searchParking(destination)
      .then(setParkingLots)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [destination, setParkingLots]);

  return { parkingLots, loading, error };
}
