import { MapPin, Clock, DollarSign, UtensilsCrossed, Navigation, Footprints } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/services/costService';
import { cn } from '@/lib/utils';
import type { ItineraryItem } from '@/types';

interface ItineraryCardProps {
  item: ItineraryItem;
  isLast?: boolean;
}

const TYPE_CONFIG = {
  activity: { icon: Footprints, label: 'Activity', color: 'text-blue-500 bg-blue-50' },
  meal: { icon: UtensilsCrossed, label: 'Meal', color: 'text-orange-500 bg-orange-50' },
  transport: { icon: Navigation, label: 'Transport', color: 'text-purple-500 bg-purple-50' },
};

export default function ItineraryCard({ item, isLast = false }: ItineraryCardProps) {
  const config = TYPE_CONFIG[item.type];
  const Icon = config.icon;

  return (
    <div className="flex gap-4">
      {/* Timeline column */}
      <div className="flex flex-col items-center">
        <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full', config.color)}>
          <Icon className="h-4 w-4" />
        </div>
        {!isLast && <div className="mt-1 w-0.5 flex-1 bg-border" />}
      </div>

      {/* Content */}
      <div className={cn('flex-1 pb-6', isLast && 'pb-0')}>
        <div className="rounded-lg border border-border bg-card p-3 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5">
              <p className="font-medium leading-tight">{item.name}</p>
              <Badge variant="outline" className="text-xs">
                {config.label}
              </Badge>
            </div>
            <p className="shrink-0 text-sm font-bold text-primary">
              {item.time}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {item.duration}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {item.location}
            </span>
            <span className="flex items-center gap-1">
              <DollarSign className="h-3 w-3" />
              {item.cost === 0 ? 'Free' : formatCurrency(item.cost)}
            </span>
          </div>

          {item.notes && (
            <p className="mt-2 rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground italic">
              {item.notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
