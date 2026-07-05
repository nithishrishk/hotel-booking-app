import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { Result } from '../../../../core/models/result.model';

export interface UserBooking {
  bookingId: number;
  roomNo: string;
  roomType: string;
  fromDate: string;
  toDate: string;
  status: string;
}

@Component({
  selector: 'app-booking-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatTableModule,
    MatDatepickerModule,
    MatInputModule,
    MatButtonModule,
    MatNativeDateModule,
    MatIconModule
  ],
  templateUrl: './booking-dialog.component.html'
})
export class BookingDialogComponent implements OnInit {
  selectedDate: Date | null = null;
  bookings: UserBooking[] = [];
  displayedColumns: string[] = ['roomNo', 'roomType', 'fromDate', 'toDate', 'status'];

  constructor(
    public dialogRef: MatDialogRef<BookingDialogComponent>,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.fetchBookings();
  }

  fetchBookings() {
    let url = environment.apiUrl + '/Rooms/bookings';
    if (this.selectedDate) {
      const dateStr = this.selectedDate.toISOString().split('T')[0];
      url += `?date=${dateStr}`;
    }
    this.http.post<Result<UserBooking[]>>(url, null).subscribe({
      next: (res) => {
        if (res.isSuccess && res.data) {
          this.bookings = res.data;
        }
      },
      error: (err) => console.error(err)
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
