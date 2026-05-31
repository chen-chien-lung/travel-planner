import { Link, useLocation } from 'react-router-dom';
import { Plane, MapPin, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { label: 'Hotels', path: '/hotels' },
  { label: 'Attractions', path: '/attractions' },
  { label: 'Itinerary', path: '/itinerary' },
  { label: 'Parking', path: '/parking' },
  { label: 'Summary', path: '/summary' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Plane className="h-5 w-5" />
          <span>TravelAI</span>
        </Link>

        {!isHome && (
          <nav className="hidden items-center gap-1 md:flex">
            {steps.map((step) => (
              <Link
                key={step.path}
                to={step.path}
                className={cn(
                  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                  pathname === step.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {step.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <Link
            to="/saved"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">My Trips</span>
          </Link>
          {isHome && (
            <Link
              to="/hotels"
              className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
            >
              <MapPin className="h-4 w-4" />
              Plan a Trip
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
