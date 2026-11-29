import {  Component,  EventEmitter,  Output,  inject} from '@angular/core';

import {  AbstractControl,  FormBuilder,  ValidationErrors,  ValidatorFn,  Validators} from '@angular/forms';

import { FlightSearchRequest } from '../../models/flight-search-request';

const noWhitespaceValidator: ValidatorFn = (  control: AbstractControl): ValidationErrors | null => {

  const value = control.value;

  return typeof value === 'string' && value.trim().length > 0
    ? null
    : { whitespace: true };
};

// Validate that From and To are different
const differentLocationsValidator: ValidatorFn = (  control: AbstractControl): ValidationErrors | null => {

  const from = control.get('from')?.value;
  const to = control.get('to')?.value;

  if (!from || !to) {
    return null;
  }

  return from.trim().toLowerCase() === to.trim().toLowerCase() ? { sameLocation: true } : null;
};

// Validate return date
const returnDateValidator: ValidatorFn = (  control: AbstractControl): ValidationErrors | null => {

  const departureDate = control.get('departureDate')?.value;
  const returnDate = control.get('returnDate')?.value;

  if (!departureDate || !returnDate) {
    return null;
  }

  return returnDate < departureDate ? { invalidReturnDate: true } : null;
};

@Component({
  selector: 'app-search-form',
  standalone: false,
  templateUrl: './search-form.html',
  styleUrl: './search-form.scss'
})
export class SearchForm {

  private readonly fb = inject(FormBuilder).nonNullable;

  @Output() searchSubmitted = new EventEmitter<FlightSearchRequest>();

  searchForm = this.fb.group(
    {
      from: ['', [Validators.required,noWhitespaceValidator]],
      to: ['', [Validators.required,noWhitespaceValidator]],
      departureDate: ['', Validators.required],
      returnDate: [''],
      passengers: [
        1,
        [
          Validators.required,
          Validators.min(1),
          Validators.max(9),
          Validators.pattern(/^[1-9]\d*$/)
        ]
      ]
    },
    {
      validators: [ differentLocationsValidator,  returnDateValidator ]
    }
  );

  onSubmit(): void {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }
    const searchRequest: FlightSearchRequest = this.searchForm.getRawValue();

    this.searchSubmitted.emit(searchRequest);
  }
}