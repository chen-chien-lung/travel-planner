import type { Hotel, HotelFilters } from '@/types';

export type HotelSortKey = 'price-asc' | 'price-desc' | 'rating' | 'stars';

export function filterHotels(hotels: Hotel[], filters: HotelFilters): Hotel[] {
  return hotels.filter((hotel) => {
    if (
      hotel.pricePerNight < filters.priceRange[0] ||
      hotel.pricePerNight > filters.priceRange[1]
    ) {
      return false;
    }
    if (filters.starRatings.length > 0 && !filters.starRatings.includes(hotel.starRating)) {
      return false;
    }
    if (filters.hotelTypes.length > 0 && !filters.hotelTypes.includes(hotel.hotelType)) {
      return false;
    }
    if (filters.hasParking && !hotel.hasParking) return false;
    if (filters.breakfastIncluded && !hotel.breakfastIncluded) return false;
    if (filters.familyFriendly && !hotel.familyFriendly) return false;

    return true;
  });
}

export function sortHotels(hotels: Hotel[], sortKey: HotelSortKey): Hotel[] {
  const sorted = [...hotels];
  switch (sortKey) {
    case 'price-asc':
      return sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
    case 'price-desc':
      return sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
    case 'rating':
      return sorted.sort((a, b) => b.guestRating - a.guestRating);
    case 'stars':
      return sorted.sort((a, b) => b.starRating - a.starRating);
  }
}
