import { Star } from 'lucide-react';
import SearchForm from '@/components/forms/SearchForm';

export default function HomePage() {
  return (
    <div className="-mt-8 -mx-4 sm:-mx-6">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-primary/80 px-4 pt-24 pb-20 sm:px-6">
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
        <div className="mx-auto -mt-6 max-w-3xl rounded-2xl border bg-card p-6 shadow-xl">
          <h2 className="mb-4 text-base font-semibold">Where are you going?</h2>
          <SearchForm />
        </div>
      </div>
    </div>
  );
}
