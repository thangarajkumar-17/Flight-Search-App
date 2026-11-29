export interface FlightSearchRequest {
  from: string;
  to: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
}