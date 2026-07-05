import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RoomService } from '../../../../core/services/room.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

export interface EditRoomData {
  id?: number;
  roomNo: string;
  roomType: string;
  isAC?: boolean;
  price?: number;
  isActive: boolean;
  roomStatus?: string;
  isAddMode: boolean;
}

@Component({
  selector: 'app-edit-room-dialog',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatDialogModule, 
    MatFormFieldModule, 
    MatSelectModule, 
    MatButtonModule, 
    MatIconModule,
    MatSnackBarModule,
    MatInputModule,
    MatCheckboxModule
  ],
  templateUrl: './edit-room-dialog.component.html'
})
export class EditRoomDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<EditRoomDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EditRoomData,
    private roomService: RoomService,
    private snackBar: MatSnackBar
  ) {
    if (!this.data.roomStatus) {
      this.data.roomStatus = 'Active';
    }
  }

  save() {
    if (this.data.isAddMode) {
      this.roomService.addRoom({
        roomNo: this.data.roomNo,
        roomType: this.data.roomType,
        isAC: this.data.isAC || false,
        price: this.data.price || 0
      }).subscribe({
        next: (res) => {
          if (res.isSuccess) {
            this.snackBar.open('Room added successfully', 'Close', { duration: 3000 });
            this.dialogRef.close(true);
          } else {
            this.snackBar.open(res.message || 'Failed to add room', 'Close', { duration: 3000 });
          }
        },
        error: (err) => {
          console.error(err);
          this.snackBar.open('Failed to add room', 'Close', { duration: 3000 });
        }
      });
    } else {
      this.roomService.updateRoom(this.data.id!, {
        roomType: this.data.roomType,
        isActive: this.data.roomStatus === 'Active',
        roomStatus: this.data.roomStatus || 'Active'
      }).subscribe({
        next: (res) => {
          if (res.isSuccess) {
            this.snackBar.open('Room updated successfully', 'Close', { duration: 3000 });
            this.dialogRef.close(true);
          } else {
            this.snackBar.open(res.message || 'Failed to update room', 'Close', { duration: 3000 });
          }
        },
        error: (err) => {
          console.error(err);
          this.snackBar.open('Failed to update room', 'Close', { duration: 3000 });
        }
      });
    }
  }

  close() {
    this.dialogRef.close();
  }
}
