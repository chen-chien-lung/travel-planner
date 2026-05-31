import { MapPin, TrendingUp, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SearchForm from '@/components/forms/SearchForm';
import { destinations } from '@/data';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="-mt-8 -mx-4 sm:-mx-6">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-primary/80 px-4 py-28 sm:px-6">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 80%, #ffffff22 0%, transparent 50%), radial-gradient(circle at 80% 20%, #ffffff15 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-white/80 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            AI-powered travel planning
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Plan Your Perfect Trip
          </h1>
          <p className="mt-4 text-lg text-white/75">
            Hotels, attractions, itineraries, and cost estimates — all in one place.
          </p>
        </div>
      </section>

      {/* Floating search card */}
      <div className="px-4 sm:px-6">
        <div className="mx-auto -mt-10 max-w-3xl rounded-2xl border bg-card p-6 shadow-xl">
          <h2 className="mb-4 text-base font-semibold">Where are you going?</h2>
          <SearchForm />
        </div>
      </div>

      {/* Popular destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-6 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Popular Destinations</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {destinations.map((dest) => (
            <button
              key={dest.city}
              type="button"
              onClick={() => navigate('/hotels')}
              className="group flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center transition-all hover:border-primary/50 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">{dest.city}</p>
                <p className="text-xs text-muted-foreground">{dest.country}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Feature highlights */}
      <section className="border-t bg-muted/30 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-2xl font-bold">Everything You Need</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: '🏨', title: 'Hotel Comparison', desc: 'Filter by price, stars, type & amenities' },
              { icon: '🗺️', title: 'Top Attractions', desc: 'Curated picks with ratings & hours' },
              { icon: '📅', title: 'Smart Itinerary', desc: 'Day-by-day schedule built for you' },
              { icon: '💰', title: 'Cost Estimator', desc: 'Real-time budget breakdown' },
            ].map((feat) => (
              <div key={feat.title} className="rounded-xl border bg-card p-5">
                <div className="mb-3 text-3xl">{feat.icon}</div>
                <h3 className="mb-1 font-semibold">{feat.title}</h3>
                <p className="text-sm text-muted-foreground">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
