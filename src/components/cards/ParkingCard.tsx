import { MapPin, Star, Car, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/services/costService';
import type { ParkingLot } from '@/types';

interface ParkingCardProps {
  lot: ParkingLot;
  selected: boolean;
  onSelect: (id: string) => void;
}

export default function ParkingCard({ lot, selected, onSelect }: ParkingCardProps) {
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-primary/50',
        selected && 'ring-2 ring-primary'
      )}
      onClick={() => onSelect(lot.id)}
    >
      <div className="relative">
        {lot.image ? (
          <img
            src={lot.image}
            alt={lot.name}
            className="h-40 w-full object-cover"
          />
        ) : (
          <div className="flex h-40 w-full items-center justify-center bg-muted">
            <Car className="h-10 w-10 text-muted-foreground/40" />
          </div>
        )}
        {lot.coveredParking && (
          <Badge variant="secondary" className="absolute top-2 left-2">Covered</Badge>
        )}
        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-3.5 w-3.5" />
          </div>
        )}
      </div>

      <CardContent className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{lot.name}</h3>
          <div className="text-right shrink-0">
            <p className="font-bold text-primary">{formatCurrency(lot.dailyRate)}</p>
            <p className="text-xs text-muted-foreground">/ day</p>
          </div>
        </div>

        {lot.reviewCount > 0 && (
          <div className="flex items-center gap-1 text-xs">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-medium">{lot.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({lot.reviewCount.toLocaleString()})</span>
          </div>
        )}

        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 shrink-0" />
          {lot.address}
        </p>
      </CardContent>

      <CardFooter className="justify-end">
        <button
          type="button"
          className={cn(
            'rounded-md px-4 py-1.5 text-sm font-medium transition-colors',
            selected
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
          )}
          onClick={(e) => { e.stopPropagation(); onSelect(lot.id); }}
        >
          {selected ? 'Selected' : 'Select'}
        </button>
      </CardFooter>
    </Card>
  );
}
