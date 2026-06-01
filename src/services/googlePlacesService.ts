import type { Hotel, HotelType, Attraction, AttractionCategory, ParkingLot } from '@/types';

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
  formattedAddress?: string;
  types?: string[];
  editorialSummary?: { text: string };
  regularOpeningHours?: { weekdayDescriptions?: string[] };
}

interface PlacesResponse {
  places?: PlaceResult[];
}

// Fetch photo URL via Place Details using query params (avoids CORS preflight on GET).
async function fetchPlacePhotoUrl(placeId: string): Promise<string> {
  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}?key=${API_KEY}&fields=photos.name`
    );
    if (!res.ok) {
      console.error('[photo] Place Details failed', res.status, await res.text());
      return '';
    }
    const data = await res.json() as { photos?: PlacePhoto[] };
    console.log('[photo] Place Details response:', data);
    const photoName = data.photos?.[0]?.name;
    if (!photoName) {
      console.warn('[photo] no photos for place', placeId);
      return '';
    }
    const url = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=800&key=${API_KEY}`;
    console.log('[photo] constructed URL:', url);
    return url;
  } catch (e) {
    console.error('[photo] fetch error:', e);
    return '';
  }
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

function typesToHotelType(types?: string[]): HotelType {
  if (!types) return 'boutique';
  if (types.some((t) => ['resort_hotel', 'resort', 'spa_hotel'].includes(t))) return 'resort';
  if (types.some((t) => ['motel', 'hostel', 'budget_japanese_inn', 'campground'].includes(t))) return 'budget';
  if (types.some((t) => ['extended_stay_hotel', 'apartment_hotel', 'business_hotel'].includes(t))) return 'business';
  if (types.some((t) => ['bed_and_breakfast', 'inn', 'japanese_inn', 'guest_house', 'farmstay'].includes(t))) return 'boutique';
  if (types.some((t) => t === 'luxury_hotel')) return 'luxury';
  return 'boutique';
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

function priceLevelToDailyParking(level?: string): number {
  switch (level) {
    case 'PRICE_LEVEL_INEXPENSIVE': return 8;
    case 'PRICE_LEVEL_MODERATE': return 15;
    case 'PRICE_LEVEL_EXPENSIVE': return 28;
    case 'PRICE_LEVEL_VERY_EXPENSIVE': return 45;
    default: return 15;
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


async function textSearch(query: string, fieldMask: string, maxResultCount = 20): Promise<PlaceResult[]> {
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
    body: JSON.stringify({ textQuery: query, languageCode: 'en', maxResultCount }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Places API error ${res.status}: ${body}`);
  }
  const data: PlacesResponse = await res.json();
  return data.places ?? [];
}

// Photos excluded — fetched separately via Place Details.
const HOTEL_FIELDS =
  'places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,' +
  'places.formattedAddress,places.editorialSummary,places.types';

const ATTRACTION_FIELDS =
  'places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,' +
  'places.formattedAddress,places.editorialSummary,places.types,places.regularOpeningHours';

export async function searchHotels(destination: string): Promise<Hotel[]> {
  const places = await textSearch(`hotels in ${destination}`, HOTEL_FIELDS);

  // Fetch each place's first photo URL via Place Details (Text Search doesn't return photos).
  const imageUrls = await Promise.all(places.map((p) => fetchPlacePhotoUrl(p.id)));

  return places.map((p, i): Hotel => ({
    id: p.id,
    name: p.displayName.text,
    starRating: priceLevelToStars(p.priceLevel),
    pricePerNight: priceLevelToNightRate(p.priceLevel),
    hotelType: typesToHotelType(p.types),
    hasParking: p.priceLevel === 'PRICE_LEVEL_EXPENSIVE' || p.priceLevel === 'PRICE_LEVEL_VERY_EXPENSIVE',
    breakfastIncluded: p.priceLevel === 'PRICE_LEVEL_VERY_EXPENSIVE',
    familyFriendly: p.priceLevel === 'PRICE_LEVEL_INEXPENSIVE' || p.priceLevel === 'PRICE_LEVEL_MODERATE',
    guestRating: p.rating ?? 4.0,
    reviewCount: p.userRatingCount ?? 0,
    image: imageUrls[i],
    address: p.formattedAddress ?? '',
    description: p.editorialSummary?.text ?? '',
    amenities: priceLevelToAmenities(p.priceLevel),
  }));
}

const CATEGORY_SEARCHES: { query: string; category: AttractionCategory }[] = [
  { query: 'museums',                              category: 'museum'        },
  { query: 'parks and gardens',                   category: 'park'          },
  { query: 'famous landmarks and monuments',      category: 'landmark'      },
  { query: 'shopping malls and markets',          category: 'shopping'      },
  { query: 'popular restaurants and food markets', category: 'food'         },
  { query: 'entertainment and amusement venues',  category: 'entertainment' },
  { query: 'nature reserves beaches and hiking',  category: 'nature'        },
  { query: 'art galleries and cultural centers',  category: 'art'           },
];

export async function searchAttractions(destination: string): Promise<Attraction[]> {
  // Run all category searches in parallel; silently skip any that fail.
  const buckets = await Promise.all(
    CATEGORY_SEARCHES.map(({ query, category }) =>
      textSearch(`${query} in ${destination}`, ATTRACTION_FIELDS, 8)
        .then((places) => places.map((p) => ({ place: p, category })))
        .catch(() => [] as { place: PlaceResult; category: AttractionCategory }[])
    )
  );

  // Flatten and deduplicate by place ID.
  const seen = new Set<string>();
  const unique = buckets.flat().filter(({ place }) => {
    if (seen.has(place.id)) return false;
    seen.add(place.id);
    return true;
  });

  // Fetch photos for all unique places in parallel.
  const imageUrls = await Promise.all(unique.map(({ place }) => fetchPlacePhotoUrl(place.id)));

  return unique
    .map(({ place, category }, i): Attraction => ({
      id: place.id,
      name: place.displayName.text,
      category,
      description: place.editorialSummary?.text ?? '',
      openingHours: place.regularOpeningHours?.weekdayDescriptions ?? [],
      ticketPrice: priceLevelToTicket(place.priceLevel),
      suggestedDuration: '2–3 hours',
      image: imageUrls[i],
      address: place.formattedAddress ?? '',
      rating: place.rating ?? 4.0,
      reviewCount: place.userRatingCount ?? 0,
    }))
    // Sort: most-reviewed first, then highest-rated as tiebreaker.
    .sort((a, b) => b.reviewCount - a.reviewCount || b.rating - a.rating);
}

const PARKING_FIELDS =
  'places.id,places.displayName,places.rating,places.userRatingCount,places.priceLevel,' +
  'places.formattedAddress,places.types';

export async function searchParking(destination: string): Promise<ParkingLot[]> {
  const places = await textSearch(`parking lots and garages in ${destination}`, PARKING_FIELDS);
  const imageUrls = await Promise.all(places.map((p) => fetchPlacePhotoUrl(p.id)));
  return places.map((p, i): ParkingLot => ({
    id: p.id,
    name: p.displayName.text,
    address: p.formattedAddress ?? '',
    dailyRate: priceLevelToDailyParking(p.priceLevel),
    coveredParking: p.types?.some((t) => ['parking_garage', 'underground_parking'].includes(t)) ?? false,
    image: imageUrls[i],
    rating: p.rating ?? 0,
    reviewCount: p.userRatingCount ?? 0,
  }));
}
