import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Flight } from '../models/flight';
import { FlightSearchRequest } from '../models/flight-search-request';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  private readonly apiUrl = 'http://localhost:3000/flights';

  constructor(private http: HttpClient) {}

  // Search flights
  searchFlights(  request: FlightSearchRequest ): Observable<Flight[]> {

    const params = new HttpParams()
      .set('from', request.from)
      .set('to', request.to)
      .set('departureDate', request.departureDate);

    return this.http.get<Flight[]>(
      this.apiUrl,
      { params }
    );
  }

  // Get flight details by ID
  getFlightById(id: number): Observable<Flight> {
    return this.http.get<Flight>( `${this.apiUrl}/${id}` );
  }
}