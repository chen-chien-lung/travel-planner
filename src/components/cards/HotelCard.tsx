import { Car, Coffee, Users, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import StarRating from '@/components/shared/StarRating';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/services/costService';
import type { Hotel } from '@/types';

interface HotelCardProps {
  hotel: Hotel;
  selected: boolean;
  onSelect: (id: string) => void;
}

const TYPE_LABEL: Record<Hotel['hotelType'], string> = {
  budget: 'Budget',
  boutique: 'Boutique',
  resort: 'Resort',
  business: 'Business',
  luxury: 'Luxury',
};

export default function HotelCard({ hotel, selected, onSelect }: HotelCardProps) {
  return (
    <Card
      className={cn(
        'cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-primary/50',
        selected && 'ring-2 ring-primary'
      )}
      onClick={() => onSelect(hotel.id)}
    >
      <div className="relative">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="h-44 w-full object-cover"
        />
        <Badge variant="secondary" className="absolute top-2 left-2 capitalize">
          {TYPE_LABEL[hotel.hotelType]}
        </Badge>
        {selected && (
          <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-3.5 w-3.5" />
          </div>
        )}
      </div>

      <CardContent className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{hotel.name}</h3>
          <div className="text-right shrink-0">
            <p className="font-bold text-primary">{formatCurrency(hotel.pricePerNight)}</p>
            <p className="text-xs text-muted-foreground">/ night</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <StarRating rating={hotel.guestRating} />
          <span className="text-xs font-semibold text-foreground">{hotel.guestRating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">({hotel.reviewCount.toLocaleString()})</span>
        </div>

        <p className="line-clamp-2 text-xs text-muted-foreground">{hotel.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {hotel.hasParking && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Car className="h-3 w-3" /> Parking
            </span>
          )}
          {hotel.breakfastIncluded && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Coffee className="h-3 w-3" /> Breakfast
            </span>
          )}
          {hotel.familyFriendly && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="h-3 w-3" /> Family
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="justify-between text-xs text-muted-foreground">
        <span>{hotel.address}</span>
        <button
          type="button"
          className={cn(
            'rounded-md px-3 py-1 text-xs font-medium transition-colors',
            selected
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
          )}
          onClick={(e) => { e.stopPropagation(); onSelect(hotel.id); }}
        >
          {selected ? 'Selected' : 'Select'}
        </button>
      </CardFooter>
    </Card>
  );
}
