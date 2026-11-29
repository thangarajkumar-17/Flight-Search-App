import {  Component,  Input,  Output,  EventEmitter} from '@angular/core';
import { Flight } from '../../models/flight';

@Component({
  selector: 'app-flight-card',
  standalone: false,
  templateUrl: './flight-card.html',
  styleUrl: './flight-card.scss'
})
export class FlightCard {

  @Input({ required: true })
  flight!: Flight;
  @Output()
  viewDetails = new EventEmitter<number>();

  onViewDetails(): void {
    this.viewDetails.emit(this.flight.id);
  }

}