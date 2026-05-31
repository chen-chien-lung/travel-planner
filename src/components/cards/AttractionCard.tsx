import { Clock, Ticket, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/services/costService';
import { useTripStore } from '@/store/tripStore';
import type { Attraction } from '@/types';

interface AttractionCardProps {
  attraction: Attraction;
  selected: boolean;
  onToggle: (id: string) => void;
}

const CATEGORY_LABEL: Record<Attraction['category'], string> = {
  museum: 'Museum',
  park: 'Park',
  landmark: 'Landmark',
  entertainment: 'Entertainment',
  shopping: 'Shopping',
  food: 'Food & Drink',
  nature: 'Nature',
  art: 'Art',
};

// Google's weekdayDescriptions: index 0 = Monday … 6 = Sunday.
// JS Date.getDay():             0 = Sunday … 6 = Saturday.
// Conversion: googleIndex = (jsDay + 6) % 7
function tripGoogleDayIndices(startDate?: string, endDate?: string): Set<number> | null {
  if (!startDate || !endDate) return null;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const indices = new Set<number>();
  const cur = new Date(start);
  while (cur <= end) {
    indices.add((cur.getDay() + 6) % 7);
    if (indices.size === 7) break; // all days covered
    cur.setDate(cur.getDate() + 1);
  }
  return indices;
}

export default function AttractionCard({ attraction, selected, onToggle }: AttractionCardProps) {
  const searchParams = useTripStore((s) => s.searchParams);

  const dayIndices = tripGoogleDayIndices(searchParams?.startDate, searchParams?.endDate);

  const hoursToShow = attraction.openingHours.length === 0
    ? ['Check website for hours']
    : dayIndices
      ? attraction.openingHours.filter((_, i) => dayIndices.has(i))
      : attraction.openingHours;

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-primary/50',
        selected && 'ring-2 ring-primary'
      )}
      onClick={() => onToggle(attraction.id)}
    >
      <div className="relative">
        <img
          src={attraction.image}
          alt={attraction.name}
          className="h-40 w-full object-cover"
        />
        <Badge variant="secondary" className="absolute top-2 left-2">
          {CATEGORY_LABEL[attraction.category]}
        </Badge>
        <div
          className={cn(
            'absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors',
            selected
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-white bg-white/70'
          )}
        >
          {selected && (
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="2,6 5,9 10,3" />
            </svg>
          )}
        </div>
      </div>

      <CardContent className="space-y-2">
        <h3 className="font-semibold leading-tight">{attraction.name}</h3>

        <div className="flex items-center gap-1 text-xs">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="font-medium">{attraction.rating.toFixed(1)}</span>
          <span className="text-muted-foreground">({attraction.reviewCount.toLocaleString()})</span>
        </div>

        <p className="line-clamp-2 text-xs text-muted-foreground">{attraction.description}</p>

        <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 font-medium text-foreground">
            <Clock className="h-3 w-3 shrink-0" /> Opening hours during your trip
          </span>
          {hoursToShow.map((h) => (
            <span key={h} className="pl-4">{h}</span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="justify-between">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" /> {attraction.suggestedDuration}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium">
          <Ticket className="h-3 w-3 text-muted-foreground" />
          {attraction.ticketPrice === 0 ? (
            <span className="text-green-600 font-semibold">Free</span>
          ) : (
            <span>{formatCurrency(attraction.ticketPrice)} / person</span>
          )}
        </span>
      </CardFooter>
    </Card>
  );
}
