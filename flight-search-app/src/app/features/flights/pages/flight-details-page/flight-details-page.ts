import {  Component,  ChangeDetectorRef,  inject} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import {  switchMap,  catchError,  finalize,  map} from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Flight } from '../../models/flight';
import { FlightService } from '../../services/flight';

@Component({
  selector: 'app-flight-details-page',
  standalone: false,
  templateUrl: './flight-details-page.html',
  styleUrl: './flight-details-page.scss'
})
export class FlightDetailsPage {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly flightService = inject(FlightService);
  private readonly cdr = inject(ChangeDetectorRef);

  flight: Flight | null = null;
  isLoading = false;
  errorMessage = '';

  constructor() {
    this.route.paramMap.pipe(
      map(params => Number(params.get('id'))),
      switchMap(id => {
        if (!Number.isInteger(id) || id <= 0) {
          this.errorMessage = 'Invalid flight ID.';
          return of(null);
        }

        this.isLoading = true;
        this.errorMessage = '';

        return this.flightService.getFlightById(id).pipe(
          catchError(error => {
            console.error('Flight details error:', error);
            this.errorMessage = 'Unable to load flight details.';
            return of(null);
          }),
          finalize(() => {
            this.isLoading = false;
            this.cdr.markForCheck();
          })
        );
      }),
      takeUntilDestroyed()).subscribe(flight => {
      this.flight = flight;
      this.cdr.markForCheck();
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

}