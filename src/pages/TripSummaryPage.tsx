import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, BookmarkCheck, Hotel, MapPin, Calendar, Car, RotateCcw } from 'lucide-react';
import CostSummary from '@/components/shared/CostSummary';
import { hotels } from '@/data';
import { parkingLots } from '@/data';
import { itineraries } from '@/data';
import { useTripStore } from '@/store/tripStore';
import { useTripNavigation } from '@/hooks/useTripNavigation';
import { useCostEstimate } from '@/hooks/useCostEstimate';
import { getItineraryById } from '@/services/itineraryService';

export default function TripSummaryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [saved, setSaved] = useState(false);

  const searchParams = useTripStore((s) => s.searchParams);
  const selectedHotelId = useTripStore((s) => s.selectedHotelId);
  const selectedAttractionIds = useTripStore((s) => s.selectedAttractionIds);
  const selectedItineraryId = useTripStore((s) => s.selectedItineraryId);
  const selectedParkingId = useTripStore((s) => s.selectedParkingId);
  const saveTrip = useTripStore((s) => s.saveTrip);
  const resetTrip = useTripStore((s) => s.resetTrip);
  const { prevStep } = useTripNavigation();

  const estimate = useCostEstimate();

  useEffect(() => {
    if (!searchParams) navigate('/', { replace: true });
  }, [searchParams, navigate]);

  if (!searchParams || !estimate) return null;

  const selectedHotel = hotels.find((h) => h.id === selectedHotelId);
  const selectedParking = parkingLots.find((p) => p.id === selectedParkingId);
  const itinerary = selectedItineraryId ? getItineraryById(itineraries, selectedItineraryId) : null;

  function handleSave() {
    if (!searchParams || !estimate) return;
    saveTrip({
      id: crypto.randomUUID(),
      search: searchParams,
      selectedHotelId,
      selectedAttractionIds,
      itineraryId: selectedItineraryId,
      selectedParkingId,
      costEstimate: estimate,
      createdAt: new Date().toISOString(),
    });
    setSaved(true);
  }

  function handleStartOver() {
    resetTrip();
    navigate('/');
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Trip Summary</h1>
        <p className="text-sm text-muted-foreground">
          {searchParams.destination} · {searchParams.startDate} → {searchParams.endDate} ·{' '}
          {searchParams.numTravelers} traveler{searchParams.numTravelers !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Selections */}
        <div className="space-y-4">
          <h2 className="font-semibold">Your Selections</h2>

          <div className="space-y-0 divide-y rounded-xl border bg-card">
            {/* Hotel */}
            <div className="flex items-start gap-3 p-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Hotel className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Hotel
                </p>
                {selectedHotel ? (
                  <>
                    <p className="font-semibold">{selectedHotel.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ${selectedHotel.pricePerNight}/night · {selectedHotel.starRating} stars
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">No hotel selected</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => navigate('/hotels')}
                className="shrink-0 text-xs text-primary hover:underline"
              >
                Edit
              </button>
            </div>

            {/* Attractions */}
            <div className="flex items-start gap-3 p-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Attractions
                </p>
                <p className="font-semibold">
                  {selectedAttractionIds.length > 0
                    ? `${selectedAttractionIds.length} attraction${selectedAttractionIds.length !== 1 ? 's' : ''} selected`
                    : 'None selected'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/attractions')}
                className="shrink-0 text-xs text-primary hover:underline"
              >
                Edit
              </button>
            </div>

            {/* Itinerary */}
            <div className="flex items-start gap-3 p-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Calendar className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Itinerary
                </p>
                <p className="font-semibold">
                  {itinerary ? itinerary.destination : 'Not selected'}
                </p>
                {itinerary && (
                  <p className="text-xs text-muted-foreground">{itinerary.days.length} days</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => navigate('/itinerary')}
                className="shrink-0 text-xs text-primary hover:underline"
              >
                Edit
              </button>
            </div>

            {/* Parking */}
            <div className="flex items-start gap-3 p-4">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Car className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Parking
                </p>
                {selectedParking ? (
                  <>
                    <p className="font-semibold">{selectedParking.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ${selectedParking.dailyRate}/day
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">No parking selected</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => navigate('/parking')}
                className="shrink-0 text-xs text-primary hover:underline"
              >
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Cost + actions */}
        <div className="space-y-4">
          <h2 className="font-semibold">Cost Breakdown</h2>
          <div className="rounded-xl border bg-card p-5">
            <CostSummary estimate={estimate} />
          </div>

          <div className="space-y-2">
            {saved ? (
              <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center">
                <BookmarkCheck className="mx-auto mb-1 h-6 w-6 text-green-600" />
                <p className="font-semibold text-green-700">Trip saved!</p>
                <p className="text-sm text-green-600">
                  Find it in{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/saved')}
                    className="underline"
                  >
                    My Trips
                  </button>
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSave}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <BookmarkCheck className="h-5 w-5" />
                Save Trip
              </button>
            )}

            <button
              type="button"
              onClick={handleStartOver}
              className="flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium hover:bg-muted"
            >
              <RotateCcw className="h-4 w-4" />
              Start Over
            </button>
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="mt-8 flex items-center border-t pt-6">
        <button
          type="button"
          onClick={() => prevStep(location.pathname)}
          className="flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
      </div>
    </div>
  );
}
