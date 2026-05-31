import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ParkingCard from '@/components/cards/ParkingCard';
import { parkingLots } from '@/data';
import { useTripStore } from '@/store/tripStore';
import { useTripNavigation } from '@/hooks/useTripNavigation';

export default function ParkingPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = useTripStore((s) => s.searchParams);
  const selectedParkingId = useTripStore((s) => s.selectedParkingId);
  const setParking = useTripStore((s) => s.setParking);
  const { nextStep, prevStep } = useTripNavigation();

  useEffect(() => {
    if (!searchParams) navigate('/', { replace: true });
  }, [searchParams, navigate]);

  if (!searchParams) return null;

  function handleSelect(id: string) {
    setParking(selectedParkingId === id ? null : id);
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Parking</h1>
        <p className="text-sm text-muted-foreground">
          Select a parking option near {searchParams.destination}, or skip if you won't need it.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {parkingLots.map((lot) => (
          <ParkingCard
            key={lot.id}
            lot={lot}
            selected={lot.id === selectedParkingId}
            onSelect={handleSelect}
          />
        ))}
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
          {selectedParkingId ? (
            <span className="text-sm font-medium text-green-600">Parking selected ✓</span>
          ) : (
            <span className="text-sm text-muted-foreground">No parking selected (optional)</span>
          )}
          <button
            type="button"
            onClick={() => nextStep(location.pathname)}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Next: Summary <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
