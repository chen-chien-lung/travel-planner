import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useHotelStore } from '@/store/hotelStore';
import { formatCurrency } from '@/services/costService';
import type { HotelType } from '@/types';

const STAR_OPTIONS = [5, 4, 3, 2, 1];
const TYPE_OPTIONS: { value: HotelType; label: string }[] = [
  { value: 'luxury', label: 'Luxury' },
  { value: 'resort', label: 'Resort' },
  { value: 'boutique', label: 'Boutique' },
  { value: 'business', label: 'Business' },
  { value: 'budget', label: 'Budget' },
];

export default function HotelFilters() {
  const { filters, setFilters, toggleStarRating, toggleHotelType, resetFilters } = useHotelStore();

  return (
    <aside className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Filters</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs text-primary underline-offset-2 hover:underline"
        >
          Reset all
        </button>
      </div>

      {/* Price range */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium">Price per night</h3>
        <Slider
          min={0}
          max={600}
          step={10}
          value={filters.priceRange}
          onValueChange={(value) =>
            setFilters({ priceRange: value as [number, number] })
          }
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{formatCurrency(filters.priceRange[0])}</span>
          <span>{formatCurrency(filters.priceRange[1])}</span>
        </div>
      </div>

      <Separator />

      {/* Star rating */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-medium">Star rating</h3>
        {STAR_OPTIONS.map((star) => (
          <div key={star} className="flex items-center gap-2">
            <Checkbox
              id={`star-${star}`}
              checked={filters.starRatings.includes(star)}
              onCheckedChange={() => toggleStarRating(star)}
            />
            <Label htmlFor={`star-${star}`} className="cursor-pointer font-normal">
              {'★'.repeat(star)}{'☆'.repeat(5 - star)}
            </Label>
          </div>
        ))}
      </div>

      <Separator />

      {/* Hotel type */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-medium">Hotel type</h3>
        {TYPE_OPTIONS.map(({ value, label }) => (
          <div key={value} className="flex items-center gap-2">
            <Checkbox
              id={`type-${value}`}
              checked={filters.hotelTypes.includes(value)}
              onCheckedChange={() => toggleHotelType(value)}
            />
            <Label htmlFor={`type-${value}`} className="cursor-pointer font-normal">
              {label}
            </Label>
          </div>
        ))}
      </div>

      <Separator />

      {/* Amenity toggles */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-medium">Amenities</h3>

        <div className="flex items-center gap-2">
          <Checkbox
            id="filter-parking"
            checked={filters.hasParking}
            onCheckedChange={(checked) => setFilters({ hasParking: !!checked })}
          />
          <Label htmlFor="filter-parking" className="cursor-pointer font-normal">
            Free parking
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="filter-breakfast"
            checked={filters.breakfastIncluded}
            onCheckedChange={(checked) => setFilters({ breakfastIncluded: !!checked })}
          />
          <Label htmlFor="filter-breakfast" className="cursor-pointer font-normal">
            Breakfast included
          </Label>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="filter-family"
            checked={filters.familyFriendly}
            onCheckedChange={(checked) => setFilters({ familyFriendly: !!checked })}
          />
          <Label htmlFor="filter-family" className="cursor-pointer font-normal">
            Family friendly
          </Label>
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={resetFilters}
      >
        Clear filters
      </Button>
    </aside>
  );
}
