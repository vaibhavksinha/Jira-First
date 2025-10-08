import { Component, OnInit } from '@angular/core';
import { Booking, BookingService } from '../booking.service';


@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']

})
export class BookingComponent implements OnInit {
  bookings: Booking[] = [];

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.bookingService.getAllBookings().subscribe(data => this.bookings = data);
  }

  deleteBooking(id: number) {
    this.bookingService.deleteBooking(id).subscribe(() => this.loadBookings());
  }

  editBooking(booking: Booking) {
    this.bookingService.updateBooking(booking).subscribe(() => this.loadBookings());
  }
}