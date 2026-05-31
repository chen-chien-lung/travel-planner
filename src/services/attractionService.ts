import type { Attraction, AttractionCategory } from '@/types';

export function filterAttractionsByCategory(
  attractions: Attraction[],
  category: AttractionCategory | 'all'
): Attraction[] {
  if (category === 'all') return attractions;
  return attractions.filter((a) => a.category === category);
}

export function sortAttractionsByRating(attractions: Attraction[]): Attraction[] {
  return [...attractions].sort((a, b) => b.rating - a.rating);
}

export function getAttractionsByIds(attractions: Attraction[], ids: string[]): Attraction[] {
  const set = new Set(ids);
  return attractions.filter((a) => set.has(a.id));
}
