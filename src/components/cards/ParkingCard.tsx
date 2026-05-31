import { MapPin, Moon, Zap, Car, Check } from 'lucide-react';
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
  const occupancyPct = Math.round(((lot.totalSpots - lot.availableSpots) / lot.totalSpots) * 100);
  const occupancyColor =
    occupancyPct > 80 ? 'bg-red-500' : occupancyPct > 50 ? 'bg-amber-500' : 'bg-green-500';

  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-primary/50',
        selected && 'ring-2 ring-primary'
      )}
      onClick={() => onSelect(lot.id)}
    >
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
              selected ? 'bg-primary text-primary-foreground' : 'bg-muted'
            )}>
              {selected ? <Check className="h-5 w-5" /> : <Car className="h-5 w-5 text-muted-foreground" />}
            </div>
            <div>
              <h3 className="font-semibold leading-tight">{lot.name}</h3>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" /> {lot.distanceFromCenter} from center
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="font-bold text-primary">{formatCurrency(lot.dailyRate)}</p>
            <p className="text-xs text-muted-foreground">/ day</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">{lot.address}</p>

        {/* Occupancy bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{lot.availableSpots} spots available</span>
            <span>{occupancyPct}% full</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn('h-full rounded-full transition-all', occupancyColor)}
              style={{ width: `${occupancyPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {lot.overnightSupported && (
            <Badge variant="secondary" className="gap-1 text-xs">
              <Moon className="h-3 w-3" /> Overnight
            </Badge>
          )}
          {lot.coveredParking && (
            <Badge variant="outline" className="text-xs">Covered</Badge>
          )}
          {lot.evCharging && (
            <Badge variant="outline" className="gap-1 text-xs">
              <Zap className="h-3 w-3" /> EV Charging
            </Badge>
          )}
        </div>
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
