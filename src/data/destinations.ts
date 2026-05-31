export interface Destination {
  city: string;
  country: string;
  description: string;
  itineraryId: string;
}

export const destinations: Destination[] = [
  { city: 'Paris', country: 'France', description: 'The City of Light', itineraryId: 'itin-city' },
  { city: 'New York', country: 'USA', description: 'The City That Never Sleeps', itineraryId: 'itin-city' },
  { city: 'Tokyo', country: 'Japan', description: 'Where tradition meets the future', itineraryId: 'itin-city' },
  { city: 'Barcelona', country: 'Spain', description: 'Gaudí, beaches, and tapas', itineraryId: 'itin-city' },
  { city: 'Rome', country: 'Italy', description: 'The Eternal City', itineraryId: 'itin-city' },
  { city: 'London', country: 'UK', description: 'History and modernity intertwined', itineraryId: 'itin-city' },
  { city: 'Banff', country: 'Canada', description: 'Rocky Mountain wilderness', itineraryId: 'itin-nature' },
  { city: 'Queenstown', country: 'New Zealand', description: 'Adventure capital of the world', itineraryId: 'itin-nature' },
  { city: 'Yosemite', country: 'USA', description: 'Iconic national park landscapes', itineraryId: 'itin-nature' },
  { city: 'Amalfi Coast', country: 'Italy', description: 'Clifftop villages and turquoise water', itineraryId: 'itin-nature' },
];

export const popularDepartures = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Houston, TX',
  'Miami, FL',
  'San Francisco, CA',
  'Seattle, WA',
  'Boston, MA',
];
