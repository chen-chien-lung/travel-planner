import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, SlidersHorizontal, AlertCircle } from 'lucide-react';
import HotelCard from '@/components/cards/HotelCard';
import HotelFilters from '@/components/forms/HotelFilters';
import { CardSkeletonGrid } from '@/components/shared/CardSkeleton';
import { useTripStore } from '@/store/tripStore';
import { useTripNavigation } from '@/hooks/useTripNavigation';
import { useHotels } from '@/hooks/useHotels';
import { useFilteredHotels } from '@/hooks/useFilteredHotels';
import type { HotelSortKey } from '@/services/hotelService';

export default function HotelResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const searchParams = useTripStore((s) => s.searchParams);
  const selectedHotelId = useTripStore((s) => s.selectedHotelId);
  const setHotel = useTripStore((s) => s.setHotel);
  const { nextStep, prevStep } = useTripNavigation();

  useEffect(() => {
    if (!searchParams) navigate('/', { replace: true });
  }, [searchParams, navigate]);

  const { hotels: rawHotels, loading, error } = useHotels(searchParams?.destination ?? '');
  const { hotels, sortKey, setSortKey } = useFilteredHotels(rawHotels);

  if (!searchParams) return null;

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Hotels in {searchParams.destination}</h1>
          <p className="text-sm text-muted-foreground">
            {searchParams.startDate} → {searchParams.endDate} · {searchParams.numTravelers} guest
            {searchParams.numTravelers !== 1 ? 's' : ''}
          </p>
        </div>
        {!loading && !error && (
          <span className="shrink-0 text-sm text-muted-foreground">{hotels.length} found</span>
        )}
      </div>

      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <HotelFilters />
        </aside>

        <div className="min-w-0 flex-1">
          {/* Toolbar */}
          <div className="mb-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-muted lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as HotelSortKey)}
              className="ml-auto rounded-lg border bg-background px-3 py-2 text-sm"
            >
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="stars">Star rating</option>
            </select>
          </div>

          {/* Mobile inline filters */}
          {filtersOpen && (
            <div className="mb-4 rounded-xl border bg-card p-4 lg:hidden">
              <HotelFilters />
            </div>
          )}

          {/* Loading */}
          {loading && (
            <CardSkeletonGrid count={6} className="sm:grid-cols-2 xl:grid-cols-3" />
          )}

          {/* Error */}
          {error && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 py-16 text-center">
              <AlertCircle className="h-8 w-8 text-destructive" />
              <p className="font-semibold text-destructive">Failed to load hotels</p>
              <p className="max-w-sm text-sm text-muted-foreground">{error}</p>
            </div>
          )}

          {/* No results after filtering */}
          {!loading && !error && hotels.length === 0 && rawHotels.length > 0 && (
            <div className="py-16 text-center text-muted-foreground">
              No hotels match your current filters.
            </div>
          )}

          {/* Results */}
          {!loading && !error && hotels.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {hotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  selected={hotel.id === selectedHotelId}
                  onSelect={(id) => setHotel(selectedHotelId === id ? null : id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="mt-8 flex items-center justify-between border-t pt-6">
        <button
          type="button"
          onClick={() => prevStep(location.pathname)}
          className="flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="flex items-center gap-3">
          {selectedHotelId && (
            <span className="text-sm font-medium text-green-600">Hotel selected ✓</span>
          )}
          <button
            type="button"
            onClick={() => nextStep(location.pathname)}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Next: Attractions <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
