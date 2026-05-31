import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: 'sm' | 'md';
}

export default function StarRating({ rating, max = 5, size = 'sm' }: StarRatingProps) {
  const starClass = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.round(Math.min(1, Math.max(0, rating - i)) * 100);
        return (
          <div key={i} className={cn('relative shrink-0', starClass)}>
            <Star className={cn(starClass, 'fill-muted text-muted')} />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill}%` }}
            >
              <Star className={cn(starClass, 'fill-amber-400 text-amber-400')} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
