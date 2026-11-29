import {  Component,  EventEmitter,  Output} from '@angular/core';

import {  FlightFilterCriteria,  StopsFilter} from '../../models/flight-filter-criteria';

@Component({
  selector: 'app-flight-filter',
  standalone: false,
  templateUrl: './flight-filter.html',
  styleUrl: './flight-filter.scss'
})
export class FlightFilter {

  @Output()
  filtersChanged = new EventEmitter<FlightFilterCriteria>();
  maxPrice: number | null = null;
  stops: StopsFilter = 'all';

  onPriceChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.maxPrice = value === '' ? null : Number(value);
    this.emitFilters();
  }

  onStopsChange(event: Event): void {
    this.stops = (event.target as HTMLSelectElement).value as StopsFilter;
    this.emitFilters();
  }

  resetFilters(): void {
    this.maxPrice = null;
    this.stops = 'all';
    this.emitFilters();
  }

  private emitFilters(): void {
    this.filtersChanged.emit({
      maxPrice: this.maxPrice, 
      stops: this.stops
    });
  }
}