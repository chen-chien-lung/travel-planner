export interface ParkingLot {
  id: string;
  name: string;
  address: string;
  dailyRate: number;
  overnightSupported: boolean;
  totalSpots: number;
  availableSpots: number;
  distanceFromCenter: string;
  coveredParking: boolean;
  evCharging: boolean;
}
