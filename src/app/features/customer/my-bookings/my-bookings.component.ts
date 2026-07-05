import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { BookingService, UserBooking } from '../../../core/services/booking.service';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './my-bookings.component.html',
  styleUrl: './my-bookings.component.css'
})
export class MyBookingsComponent implements OnInit {
  bookings: UserBooking[] = [];
  displayedColumns: string[] = ['bookingId', 'roomNo', 'roomType', 'fromDate', 'toDate', 'status'];

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.bookingService.getMyBookings().subscribe({
      next: (res) => {
        if (res.isSuccess && res.data) {
          this.bookings = res.data;
        }
      },
      error: (err) => console.error(err)
    });
  }
}
