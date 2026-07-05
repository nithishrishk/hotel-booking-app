import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { BookingService } from '../../../core/services/booking.service';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-book-room',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatDatepickerModule, MatInputModule, MatSelectModule, MatButtonModule, MatNativeDateModule, MatSnackBarModule, RouterModule],
  templateUrl: './book-room.component.html',
  styleUrl: './book-room.component.css'
})
export class BookRoomComponent {
  bookForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.bookForm = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      roomType: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      const formValue = this.bookForm.value;
      

      const payload = {
        ...formValue,
        fromDate: formValue.fromDate.toISOString().split('T')[0],
        toDate: formValue.toDate.toISOString().split('T')[0]
      };

      this.bookingService.bookRoom(payload).subscribe({
        next: (res) => {
          if (res.isSuccess) {
            this.snackBar.open(res.message || 'Room booked successfully', 'Close', { duration: 3000 });
            this.router.navigate(['/customer/my-bookings']);
          } else {
            this.snackBar.open(res.message || 'Failed to book room', 'Close', { duration: 3000 });
          }
        },
        error: (err) => {
          this.snackBar.open(err.error?.message || 'Failed to book room', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
