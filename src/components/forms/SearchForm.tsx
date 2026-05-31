import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Calendar, Users, Plane } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTripStore } from '@/store/tripStore';
import { useTripNavigation } from '@/hooks/useTripNavigation';
import type { TripSearch } from '@/types';

const schema = z
  .object({
    departureLocation: z.string().min(2, 'Enter a departure location'),
    destination: z.string().min(2, 'Enter a destination'),
    startDate: z.string().min(1, 'Select a start date'),
    endDate: z.string().min(1, 'Select an end date'),
    numTravelers: z.number().min(1, 'At least 1 traveler').max(20, 'Max 20 travelers'),
    transportationType: z.enum(['car', 'plane', 'train', 'bus']),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: 'End date must be after start date',
    path: ['endDate'],
  });

type FormValues = z.infer<typeof schema>;

const today = new Date().toISOString().split('T')[0];

export default function SearchForm() {
  const setSearch = useTripStore((s) => s.setSearch);
  const { startPlanning } = useTripNavigation();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      transportationType: 'plane',
      numTravelers: 2,
    },
  });

  function onSubmit(values: FormValues) {
    setSearch(values as TripSearch);
    startPlanning();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Row 1: locations */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="departure">
            <MapPin className="h-3.5 w-3.5" /> From
          </Label>
          <Input
            id="departure"
            placeholder="New York, NY"
            {...register('departureLocation')}
          />
          {errors.departureLocation && (
            <p className="text-xs text-destructive">{errors.departureLocation.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="destination">
            <MapPin className="h-3.5 w-3.5" /> To
          </Label>
          <Input
            id="destination"
            placeholder="Paris, France"
            {...register('destination')}
          />
          {errors.destination && (
            <p className="text-xs text-destructive">{errors.destination.message}</p>
          )}
        </div>
      </div>

      {/* Row 2: dates */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="startDate">
            <Calendar className="h-3.5 w-3.5" /> Check-in
          </Label>
          <Input
            id="startDate"
            type="date"
            min={today}
            {...register('startDate')}
          />
          {errors.startDate && (
            <p className="text-xs text-destructive">{errors.startDate.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="endDate">
            <Calendar className="h-3.5 w-3.5" /> Check-out
          </Label>
          <Input
            id="endDate"
            type="date"
            min={today}
            {...register('endDate')}
          />
          {errors.endDate && (
            <p className="text-xs text-destructive">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      {/* Row 3: travelers + transport */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="travelers">
            <Users className="h-3.5 w-3.5" /> Travelers
          </Label>
          <Input
            id="travelers"
            type="number"
            min={1}
            max={20}
            {...register('numTravelers', { valueAsNumber: true })}
          />
          {errors.numTravelers && (
            <p className="text-xs text-destructive">{errors.numTravelers.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label>
            <Plane className="h-3.5 w-3.5" /> Transport
          </Label>
          <Controller
            name="transportationType"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select transport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="plane">✈ Plane</SelectItem>
                  <SelectItem value="car">🚗 Car</SelectItem>
                  <SelectItem value="train">🚆 Train</SelectItem>
                  <SelectItem value="bus">🚌 Bus</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.transportationType && (
            <p className="text-xs text-destructive">{errors.transportationType.message}</p>
          )}
        </div>
      </div>

      <Button type="submit" className="w-full">
        Search Trips
      </Button>
    </form>
  );
}
