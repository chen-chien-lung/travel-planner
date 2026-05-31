import type { Hotel, Attraction, ParkingLot, TripSearch, CostEstimate } from '@/types';

const FOOD_COST_PER_PERSON_PER_DAY = 60;

const TRANSPORT_COST: Record<string, number> = {
  plane: 350,
  train: 120,
  bus: 60,
  car: 80,
};

export function computeTripNights(search: TripSearch): number {
  const start = new Date(search.startDate);
  const end = new Date(search.endDate);
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 1);
}

export function computeCostEstimate(
  search: TripSearch,
  hotel: Hotel | null,
  attractions: Attraction[],
  parking: ParkingLot | null
): CostEstimate {
  const nights = computeTripNights(search);
  const days = nights + 1;

  const hotelTotal = hotel ? hotel.pricePerNight * nights : 0;

  const foodTotal = FOOD_COST_PER_PERSON_PER_DAY * search.numTravelers * days;

  const attractionsTotal =
    attractions.reduce((sum, a) => sum + a.ticketPrice, 0) * search.numTravelers;

  const parkingTotal = parking ? parking.dailyRate * days : 0;

  const transportationTotal =
    (TRANSPORT_COST[search.transportationType] ?? 100) * search.numTravelers;

  return {
    hotelTotal,
    foodTotal,
    attractionsTotal,
    parkingTotal,
    transportationTotal,
    grandTotal: hotelTotal + foodTotal + attractionsTotal + parkingTotal + transportationTotal,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}
