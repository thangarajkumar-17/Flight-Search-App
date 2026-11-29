import { Component, ChangeDetectorRef, inject} from '@angular/core';
import { Router } from '@angular/router';
import {  Subject,  BehaviorSubject,  combineLatest,  of} from 'rxjs';
import {  switchMap,  catchError,  finalize,  map} from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Flight } from '../../models/flight';
import { FlightSearchRequest }  from '../../models/flight-search-request';

import { FlightFilterCriteria }  from '../../models/flight-filter-criteria';

import { FlightService }  from '../../services/flight';

@Component({
  selector: 'app-flight-search-page',
  standalone: false,
  templateUrl: './flight-search-page.html',
  styleUrl: './flight-search-page.scss'
})
export class FlightSearchPage {

  private readonly flightService = inject(FlightService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly searchRequests$ = new Subject<FlightSearchRequest>();

  // Original API response
  private readonly allFlights$ = new BehaviorSubject<Flight[]>([]);

  // Current filter selections
  private readonly filterCriteria$ = new BehaviorSubject<FlightFilterCriteria>({
      maxPrice: null,
      stops: 'all'
    });

  flights: Flight[] = [];
  filteredFlights: Flight[] = [];
  isLoading = false;
  errorMessage = '';
  hasSearched = false;

  constructor() {
    // Apply filters whenever flights or filter criteria change
    combineLatest([ this.allFlights$,  this.filterCriteria$ ]).pipe(
      map(([flights, criteria]) => {
        return flights.filter(flight => {
          const matchesPrice = criteria.maxPrice === null ||  flight.price <= criteria.maxPrice;

          const matchesStops = criteria.stops === 'all' || (criteria.stops === '0' && flight.stops === 0) ||  (criteria.stops === '1' && flight.stops === 1) || (criteria.stops === '2+' && flight.stops >= 2);
          return matchesPrice && matchesStops;
        });

      }),
      takeUntilDestroyed()
    ).subscribe(filteredFlights => {
      this.filteredFlights = filteredFlights;
      this.cdr.markForCheck();
    });

    // Handle flight search API requests
    this.searchRequests$.pipe(
      switchMap(request => {
        this.isLoading = true;
        this.cdr.markForCheck();
        return this.flightService.searchFlights(request).pipe(
          catchError(error => {
            console.error('Flight search failed:', error);
            this.errorMessage = 'Unable to load flights. Please try again.';
            return of([] as Flight[]);
          }),
          finalize(() => {
            this.isLoading = false;
            this.cdr.markForCheck();
          })
        );
      }),
      takeUntilDestroyed()).subscribe(flights => {
      this.flights = flights;
      this.allFlights$.next(flights);
      console.log('Flights received:', flights.length);
      this.cdr.markForCheck();

    });
  }

  // Search event from SearchForm component
  onSearch(request: FlightSearchRequest): void {

    console.log('Search request:', request);
    this.flights = [];
    this.filteredFlights = [];
    this.allFlights$.next([]);
    this.errorMessage = '';
    this.hasSearched = true;
    this.searchRequests$.next(request);
  }

  // Filter event from FlightFilter component
  onFiltersChanged(criteria: FlightFilterCriteria): void {
    this.filterCriteria$.next(criteria);
  }

  // Navigate to flight details
  onFlightSelected(id: number): void {
    this.router.navigate(['/flight', id]);
  }
}