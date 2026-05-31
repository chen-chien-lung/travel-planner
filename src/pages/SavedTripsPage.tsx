import { useNavigate } from 'react-router-dom';
import { BookOpen, Trash2, MapPin, Calendar, Users, DollarSign } from 'lucide-react';
import EmptyState from '@/components/shared/EmptyState';
import { useTripStore } from '@/store/tripStore';
import { formatCurrency } from '@/services/costService';
import type { SavedTrip } from '@/types';

export default function SavedTripsPage() {
  const navigate = useNavigate();
  const savedTrips = useTripStore((s) => s.savedTrips);
  const loadTrip = useTripStore((s) => s.loadTrip);
  const deleteTrip = useTripStore((s) => s.deleteTrip);

  function handleLoad(trip: SavedTrip) {
    loadTrip(trip);
    navigate('/summary');
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Saved Trips</h1>
        <p className="text-sm text-muted-foreground">
          {savedTrips.length} saved trip{savedTrips.length !== 1 ? 's' : ''}
        </p>
      </div>

      {savedTrips.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No saved trips yet"
          description="Plan a trip and save it to see it here."
          action={{ label: 'Plan a Trip', onClick: () => navigate('/') }}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedTrips.map((trip) => (
            <div key={trip.id} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    <h3 className="font-semibold">{trip.search.destination}</h3>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    From {trip.search.departureLocation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteTrip(trip.id)}
                  className="rounded-md p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  aria-label="Delete trip"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {/* Details */}
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>
                    {trip.search.startDate} → {trip.search.endDate}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  <span>
                    {trip.search.numTravelers} traveler{trip.search.numTravelers !== 1 ? 's' : ''}{' '}
                    · {trip.search.transportationType}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-3.5 w-3.5" />
                  <span className="font-semibold text-foreground">
                    {formatCurrency(trip.costEstimate.grandTotal)} estimated
                  </span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t pt-3">
                <p className="text-xs text-muted-foreground">
                  Saved {new Date(trip.createdAt).toLocaleDateString()}
                </p>
                <button
                  type="button"
                  onClick={() => handleLoad(trip)}
                  className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Load Trip
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
