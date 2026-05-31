import type { Itinerary } from '@/types';

export function getItineraryById(
  itineraries: Itinerary[],
  id: string
): Itinerary | undefined {
  return itineraries.find((itin) => itin.id === id);
}

export function getDefaultItineraryId(destination: string): string {
  const lower = destination.toLowerCase();
  const natureKeywords = ['banff', 'yosemite', 'queenstown', 'amalfi', 'lake', 'forest', 'nature'];
  const isNature = natureKeywords.some((kw) => lower.includes(kw));
  return isNature ? 'itin-nature' : 'itin-city';
}

export function countItineraryNights(itinerary: Itinerary): number {
  return itinerary.days.length;
}

export function totalItineraryCost(itinerary: Itinerary): number {
  return itinerary.days.reduce((total, day) => {
    const morningCost = day.morning.reduce((s, i) => s + i.cost, 0);
    const afternoonCost = day.afternoon.reduce((s, i) => s + i.cost, 0);
    const eveningCost = day.evening.reduce((s, i) => s + i.cost, 0);
    return total + morningCost + day.lunch.cost + afternoonCost + day.dinner.cost + eveningCost;
  }, 0);
}
