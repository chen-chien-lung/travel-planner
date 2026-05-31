import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import DaySchedule from '@/components/shared/DaySchedule';
import { itineraries } from '@/data';
import { useTripStore } from '@/store/tripStore';
import { useTripNavigation } from '@/hooks/useTripNavigation';
import { getDefaultItineraryId, getItineraryById } from '@/services/itineraryService';

const ITINERARY_OPTIONS = [
  { id: 'itin-city', label: 'City Break', description: '3-day urban exploration' },
  { id: 'itin-nature', label: 'Nature Escape', description: '2-day outdoor adventure' },
];

export default function ItineraryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeDay, setActiveDay] = useState(0);

  const searchParams = useTripStore((s) => s.searchParams);
  const selectedItineraryId = useTripStore((s) => s.selectedItineraryId);
  const setItinerary = useTripStore((s) => s.setItinerary);
  const { nextStep, prevStep } = useTripNavigation();

  useEffect(() => {
    if (!searchParams) {
      navigate('/', { replace: true });
      return;
    }
    if (!selectedItineraryId) {
      setItinerary(getDefaultItineraryId(searchParams.destination));
    }
  }, [searchParams, selectedItineraryId, setItinerary, navigate]);

  if (!searchParams) return null;

  const currentId = selectedItineraryId ?? getDefaultItineraryId(searchParams.destination);
  const itinerary = getItineraryById(itineraries, currentId);

  if (!itinerary) return null;

  function handleSelectItinerary(id: string) {
    setItinerary(id);
    setActiveDay(0);
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Your Itinerary</h1>
        <p className="text-sm text-muted-foreground">
          Day-by-day schedule for {searchParams.destination}
        </p>
      </div>

      {/* Itinerary style selector */}
      <div className="mb-6 grid max-w-sm grid-cols-2 gap-3">
        {ITINERARY_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleSelectItinerary(opt.id)}
            className={cn(
              'rounded-xl border p-4 text-left transition-all hover:border-primary/50',
              currentId === opt.id && 'border-primary bg-primary/5 ring-1 ring-primary'
            )}
          >
            <p className="text-sm font-semibold">{opt.label}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{opt.description}</p>
          </button>
        ))}
      </div>

      {/* Day tabs */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {itinerary.days.map((day, idx) => (
          <button
            key={day.date}
            type="button"
            onClick={() => setActiveDay(idx)}
            className={cn(
              'flex shrink-0 items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
              activeDay === idx
                ? 'border-primary bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            )}
          >
            <Calendar className="h-3.5 w-3.5" />
            {day.date}
          </button>
        ))}
      </div>

      {/* Schedule */}
      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <DaySchedule day={itinerary.days[activeDay]} />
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
        <button
          type="button"
          onClick={() => nextStep(location.pathname)}
          className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Next: Parking <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
