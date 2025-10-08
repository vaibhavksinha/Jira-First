import { Component, OnInit } from '@angular/core';
import { FlightsService, Flight } from '../flights.service';

@Component({
  selector: 'app-flights',
  templateUrl: './flights.component.html',
  styleUrls: ['/flights.componenet.css'],
})
export class FlightsComponent implements OnInit {
  flights: Flight[] = [];

  constructor(private flightsService: FlightsService) {}

  ngOnInit(): void {
    this.loadFlights();
  }

  loadFlights() {
    this.flightsService.getAllFlights().subscribe(data => this.flights = data);
  }

  deleteFlight(id: number) {
    this.flightsService.deleteFlight(id).subscribe(() => this.loadFlights());
  }

  editFlight(flight: Flight) {
    this.flightsService.updateFlight(flight).subscribe(() => this.loadFlights());
  }
}
