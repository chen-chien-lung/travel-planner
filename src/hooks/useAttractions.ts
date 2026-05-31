import { useEffect, useState } from 'react';
import { useCatalogStore } from '@/store/catalogStore';
import { searchAttractions } from '@/services/googlePlacesService';

export function useAttractions(destination: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const attractions = useCatalogStore((s) => s.attractions);
  const setAttractions = useCatalogStore((s) => s.setAttractions);

  useEffect(() => {
    if (!destination) return;
    setLoading(true);
    setError(null);
    searchAttractions(destination)
      .then(setAttractions)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [destination, setAttractions]);

  return { attractions, loading, error };
}
