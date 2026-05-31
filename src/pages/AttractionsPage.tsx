import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Map, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import AttractionCard from '@/components/cards/AttractionCard';
import EmptyState from '@/components/shared/EmptyState';
import { CardSkeletonGrid } from '@/components/shared/CardSkeleton';
import { useTripStore } from '@/store/tripStore';
import { useTripNavigation } from '@/hooks/useTripNavigation';
import { useAttractions } from '@/hooks/useAttractions';
import { filterAttractionsByCategory } from '@/services/attractionService';
import type { AttractionCategory } from '@/types';

const CATEGORIES: { value: AttractionCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'museum', label: 'Museum' },
  { value: 'park', label: 'Park' },
  { value: 'landmark', label: 'Landmark' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'food', label: 'Food' },
  { value: 'nature', label: 'Nature' },
  { value: 'art', label: 'Art' },
];

export default function AttractionsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState<AttractionCategory | 'all'>('all');

  const searchParams = useTripStore((s) => s.searchParams);
  const selectedAttractionIds = useTripStore((s) => s.selectedAttractionIds);
  const toggleAttraction = useTripStore((s) => s.toggleAttraction);
  const { nextStep, prevStep } = useTripNavigation();

  useEffect(() => {
    if (!searchParams) navigate('/', { replace: true });
  }, [searchParams, navigate]);

  const { attractions: allAttractions, loading, error } = useAttractions(
    searchParams?.destination ?? ''
  );

  if (!searchParams) return null;

  const filtered = filterAttractionsByCategory(allAttractions, activeCategory);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Attractions</h1>
          <p className="text-sm text-muted-foreground">
            Select activities you'd like to include in {searchParams.destination}
          </p>
        </div>
        {selectedAttractionIds.length > 0 && (
          <span className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            {selectedAttractionIds.length} selected
          </span>
        )}
      </div>

      {/* Category chips */}
      <div className="mb-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => setActiveCategory(cat.value)}
            className={cn(
              'rounded-full border px-3 py-1 text-sm font-medium transition-colors',
              activeCategory === cat.value
                ? 'border-primary bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <CardSkeletonGrid count={8} className="sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
      )}

      {/* Error */}
      {error && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 py-16 text-center">
          <AlertCircle className="h-8 w-8 text-destructive" />
          <p className="font-semibold text-destructive">Failed to load attractions</p>
          <p className="max-w-sm text-sm text-muted-foreground">{error}</p>
        </div>
      )}

      {/* No results in selected category */}
      {!loading && !error && filtered.length === 0 && allAttractions.length > 0 && (
        <EmptyState
          icon={Map}
          title="No attractions in this category"
          description="Select a different category to see more options."
        />
      )}

      {/* Results */}
      {!loading && !error && filtered.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((attraction) => (
            <AttractionCard
              key={attraction.id}
              attraction={attraction}
              selected={selectedAttractionIds.includes(attraction.id)}
              onToggle={toggleAttraction}
            />
          ))}
        </div>
      )}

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
          {selectedAttractionIds.length > 0 && (
            <span className="text-sm font-medium text-green-600">
              {selectedAttractionIds.length} attraction
              {selectedAttractionIds.length !== 1 ? 's' : ''} selected ✓
            </span>
          )}
          <button
            type="button"
            onClick={() => nextStep(location.pathname)}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Next: Itinerary <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
