export type AttractionCategory =
  | 'museum'
  | 'park'
  | 'landmark'
  | 'entertainment'
  | 'shopping'
  | 'food'
  | 'nature'
  | 'art';

export interface Attraction {
  id: string;
  name: string;
  category: AttractionCategory;
  description: string;
  openingHours: string[];
  ticketPrice: number;
  suggestedDuration: string;
  image: string;
  address: string;
  rating: number;
  reviewCount: number;
}
