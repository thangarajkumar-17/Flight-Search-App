import {  Component,  Input,  Output,  EventEmitter} from '@angular/core';
import { Flight } from '../../models/flight';

@Component({
  selector: 'app-flight-list',
  standalone: false,
  templateUrl: './flight-list.html',
  styleUrl: './flight-list.scss'
})
export class FlightList {
  @Input({ required: true })
  flights: Flight[] = [];
  @Output()
  flightSelected = new EventEmitter<number>();

  onViewDetails(id: number): void {
    this.flightSelected.emit(id);
  }

}