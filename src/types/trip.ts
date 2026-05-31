export type TransportationType = 'car' | 'plane' | 'train' | 'bus';

export interface TripSearch {
  departureLocation: string;
  destination: string;
  startDate: string;
  endDate: string;
  numTravelers: number;
  transportationType: TransportationType;
}

export interface CostEstimate {
  hotelTotal: number;
  foodTotal: number;
  attractionsTotal: number;
  parkingTotal: number;
  transportationTotal: number;
  grandTotal: number;
}

export interface SavedTrip {
  id: string;
  search: TripSearch;
  selectedHotelId: string | null;
  selectedAttractionIds: string[];
  itineraryId: string | null;
  selectedParkingId: string | null;
  costEstimate: CostEstimate;
  createdAt: string;
}
