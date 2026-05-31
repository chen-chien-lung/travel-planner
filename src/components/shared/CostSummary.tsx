import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/services/costService';
import type { CostEstimate } from '@/types';

interface CostSummaryProps {
  estimate: CostEstimate;
}

const LINE_ITEMS: { key: keyof Omit<CostEstimate, 'grandTotal'>; label: string }[] = [
  { key: 'hotelTotal', label: 'Hotel' },
  { key: 'foodTotal', label: 'Food & Dining' },
  { key: 'attractionsTotal', label: 'Attractions' },
  { key: 'parkingTotal', label: 'Parking' },
  { key: 'transportationTotal', label: 'Transportation' },
];

export default function CostSummary({ estimate }: CostSummaryProps) {
  return (
    <div className="space-y-2.5">
      {LINE_ITEMS.map(({ key, label }) => (
        <div key={key} className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{label}</span>
          <span className={estimate[key] === 0 ? 'text-muted-foreground/50' : ''}>
            {formatCurrency(estimate[key])}
          </span>
        </div>
      ))}
      <Separator />
      <div className="flex items-center justify-between font-semibold">
        <span>Estimated Total</span>
        <span className="text-xl text-primary">{formatCurrency(estimate.grandTotal)}</span>
      </div>
    </div>
  );
}
