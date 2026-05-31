export type HotelType = 'budget' | 'boutique' | 'resort' | 'business' | 'luxury';

export interface Hotel {
  id: string;
  name: string;
  starRating: 1 | 2 | 3 | 4 | 5;
  pricePerNight: number;
  hotelType: HotelType;
  hasParking: boolean;
  breakfastIncluded: boolean;
  familyFriendly: boolean;
  guestRating: number;
  reviewCount: number;
  image: string;
  address: string;
  description: string;
  amenities: string[];
}

export interface HotelFilters {
  priceRange: [number, number];
  starRatings: number[];
  hotelTypes: HotelType[];
  hasParking: boolean;
  breakfastIncluded: boolean;
  familyFriendly: boolean;
}
