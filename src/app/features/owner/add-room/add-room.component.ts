import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { RoomService } from '../../../core/services/room.service';

@Component({
  selector: 'app-add-room',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule, MatCheckboxModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './add-room.component.html',
  styleUrl: './add-room.component.css'
})
export class AddRoomComponent {
  addRoomForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private roomService: RoomService,
    private snackBar: MatSnackBar
  ) {
    this.addRoomForm = this.fb.group({
      roomNo: ['', Validators.required],
      roomType: ['', Validators.required],
      isAC: [false],
      price: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit() {
    if (this.addRoomForm.valid) {
      this.roomService.addRoom(this.addRoomForm.value).subscribe({
        next: (res) => {
          this.snackBar.open(res.message || 'Room added successfully', 'Close', { duration: 3000 });
          this.addRoomForm.reset({ isAC: false, price: 0 });
        },
        error: (err) => {
          this.snackBar.open(err.error?.message || 'Failed to add room', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
