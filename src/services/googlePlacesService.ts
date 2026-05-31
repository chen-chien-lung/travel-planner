import type { Hotel, HotelType, Attraction, AttractionCategory } from '@/types';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;
const PLACES_URL = 'https://places.googleapis.com/v1/places:searchText';

interface PlacePhoto {
  name: string;
}

interface PlaceResult {
  id: string;
  displayName: { text: string };
  rating?: number;
  userRatingCount?: number;
  priceLevel?: string;
  photos?: PlacePhoto[];
  formattedAddress?: string;
  types?: string[];
  editorialSummary?: { text: string };
  regularOpeningHours?: { weekdayDescriptions?: string[] };
}

interface PlacesResponse {
  places?: PlaceResult[];
}

function photoUrl(photo: PlacePhoto): string {
  return `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=800&key=${API_KEY}`;
}

function priceLevelToNightRate(level?: string): number {
  switch (level) {
    case 'PRICE_LEVEL_INEXPENSIVE': return 85;
    case 'PRICE_LEVEL_MODERATE': return 160;
    case 'PRICE_LEVEL_EXPENSIVE': return 280;
    case 'PRICE_LEVEL_VERY_EXPENSIVE': return 450;
    default: return 130;
  }
}

function priceLevelToStars(level?: string): 1 | 2 | 3 | 4 | 5 {
  switch (level) {
    case 'PRICE_LEVEL_INEXPENSIVE': return 2;
    case 'PRICE_LEVEL_MODERATE': return 3;
    case 'PRICE_LEVEL_EXPENSIVE': return 4;
    case 'PRICE_LEVEL_VERY_EXPENSIVE': return 5;
    default: return 3;
  }
}

function priceLevelToHotelType(level?: string): HotelType {
  switch (level) {
    case 'PRICE_LEVEL_INEXPENSIVE': return 'budget';
    case 'PRICE_LEVEL_MODERATE': return 'boutique';
    case 'PRICE_LEVEL_EXPENSIVE': return 'resort';
    case 'PRICE_LEVEL_VERY_EXPENSIVE': return 'luxury';
    default: return 'boutique';
  }
}

function priceLevelToAmenities(level?: string): string[] {
  switch (level) {
    case 'PRICE_LEVEL_INEXPENSIVE': return ['WiFi'];
    case 'PRICE_LEVEL_MODERATE': return ['WiFi', 'Breakfast available'];
    case 'PRICE_LEVEL_EXPENSIVE': return ['WiFi', 'Pool', 'Restaurant', 'Gym'];
    case 'PRICE_LEVEL_VERY_EXPENSIVE': return ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Concierge', 'Gym'];
    default: return ['WiFi'];
  }
}

function priceLevelToTicket(level?: string): number {
  switch (level) {
    case 'PRICE_LEVEL_FREE': return 0;
    case 'PRICE_LEVEL_INEXPENSIVE': return 12;
    case 'PRICE_LEVEL_MODERATE': return 28;
    case 'PRICE_LEVEL_EXPENSIVE': return 55;
    default: return 0;
  }
}

function typesToCategory(types?: string[]): AttractionCategory {
  if (!types) return 'landmark';
  if (types.some((t) => t === 'museum' || t === 'art_gallery')) return 'museum';
  if (types.some((t) => t === 'park' || t === 'national_park' || t === 'botanical_garden')) return 'park';
  if (types.some((t) => t === 'shopping_mall' || t === 'store' || t === 'market')) return 'shopping';
  if (types.some((t) => t === 'restaurant' || t === 'food' || t === 'cafe' || t === 'bakery')) return 'food';
  if (types.some((t) => t === 'amusement_park' || t === 'movie_theater' || t === 'night_club')) return 'entertainment';
  if (types.some((t) => t === 'campground' || t === 'hiking_area' || t === 'beach')) return 'nature';
  if (types.some((t) => t === 'art_gallery' || t === 'cultural_center')) return 'art';
  return 'landmark';
}

async function textSearch(query: string, fieldMask: string): Promise<PlaceResult[]> {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('Google Maps API key is not configured. Add VITE_GOOGLE_MAPS_API_KEY to your .env file.');
  }
  const res = await fetch(PLACES_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': API_KEY,
      'X-Goog-FieldMask': fieldMask,
    },
    body: JSON.stringify({ textQuery: query, languageCode: 'en', maxResultCount: 20 }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Places API error ${res.status}: ${body}`);
  }
  const data: PlacesResponse = await res.json();
  return data.places ?? [];
}

const HOTEL_FIELDS =
  'places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,places.photos,places.formattedAddress,places.editorialSummary,places.types';

const ATTRACTION_FIELDS =
  'places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,places.photos,places.formattedAddress,places.editorialSummary,places.types,places.regularOpeningHours';

export async function searchHotels(destination: string): Promise<Hotel[]> {
  const places = await textSearch(`hotels in ${destination}`, HOTEL_FIELDS);
  return places.map((p): Hotel => ({
    id: p.id,
    name: p.displayName.text,
    starRating: priceLevelToStars(p.priceLevel),
    pricePerNight: priceLevelToNightRate(p.priceLevel),
    hotelType: priceLevelToHotelType(p.priceLevel),
    hasParking: p.priceLevel === 'PRICE_LEVEL_EXPENSIVE' || p.priceLevel === 'PRICE_LEVEL_VERY_EXPENSIVE',
    breakfastIncluded: p.priceLevel === 'PRICE_LEVEL_VERY_EXPENSIVE',
    familyFriendly: p.priceLevel === 'PRICE_LEVEL_INEXPENSIVE' || p.priceLevel === 'PRICE_LEVEL_MODERATE',
    guestRating: p.rating ?? 4.0,
    reviewCount: p.userRatingCount ?? 0,
    image: p.photos?.[0] ? photoUrl(p.photos[0]) : '',
    address: p.formattedAddress ?? '',
    description: p.editorialSummary?.text ?? '',
    amenities: priceLevelToAmenities(p.priceLevel),
  }));
}

export async function searchAttractions(destination: string): Promise<Attraction[]> {
  const places = await textSearch(`tourist attractions in ${destination}`, ATTRACTION_FIELDS);
  return places.map((p): Attraction => ({
    id: p.id,
    name: p.displayName.text,
    category: typesToCategory(p.types),
    description: p.editorialSummary?.text ?? '',
    openingHours: p.regularOpeningHours?.weekdayDescriptions?.[0] ?? 'Check website for hours',
    ticketPrice: priceLevelToTicket(p.priceLevel),
    suggestedDuration: '2–3 hours',
    image: p.photos?.[0] ? photoUrl(p.photos[0]) : '',
    address: p.formattedAddress ?? '',
    rating: p.rating ?? 4.0,
    reviewCount: p.userRatingCount ?? 0,
  }));
}
