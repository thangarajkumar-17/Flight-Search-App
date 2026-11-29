export type StopsFilter = 'all' | '0' | '1' | '2+';

export interface FlightFilterCriteria {
  maxPrice: number | null;
  stops: StopsFilter;
}