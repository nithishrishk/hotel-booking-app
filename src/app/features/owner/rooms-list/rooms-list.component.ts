import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RoomService, RoomStatus } from '../../../core/services/room.service';
import { BookingDialogComponent } from './booking-dialog/booking-dialog.component';
import { EditRoomDialogComponent } from './edit-room-dialog/edit-room-dialog.component';

@Component({
  selector: 'app-rooms-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatDatepickerModule, MatInputModule, MatButtonModule, MatNativeDateModule, MatDialogModule, RouterModule, MatIconModule, MatTooltipModule],
  templateUrl: './rooms-list.component.html',
  styleUrl: './rooms-list.component.css'
})
export class RoomsListComponent implements OnInit {
  selectedDate: Date = new Date();
  rooms: RoomStatus[] = [];
  displayedColumns: string[] = ['roomNo', 'roomType', 'isAC', 'price', 'status', 'actions'];

  constructor(private roomService: RoomService, private dialog: MatDialog) {}

  ngOnInit() {
    this.fetchRooms();
  }

  fetchRooms() {
    if (!this.selectedDate) return;
    const dateStr = this.selectedDate.toISOString().split('T')[0];
    this.roomService.getRoomsStatus(dateStr).subscribe({
      next: (res) => {
        if (res.isSuccess && res.data) {
          this.rooms = res.data;
        }
      },
      error: (err) => console.error(err)
    });
  }

  openBookingDialog() {
    this.dialog.open(BookingDialogComponent, {
      width: '800px'
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(EditRoomDialogComponent, {
      width: '400px',
      data: {
        isAddMode: true,
        roomNo: '',
        roomType: 'Single',
        isAC: false,
        price: 0
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.fetchRooms();
      }
    });
  }

  openEditDialog(room: RoomStatus) {
    const dialogRef = this.dialog.open(EditRoomDialogComponent, {
      width: '400px',
      data: {
        isAddMode: false,
        id: room.id,
        roomNo: room.roomNo,
        roomType: room.roomType,
        isActive: room.isActive,
        roomStatus: room.isActive ? 'Active' : 'Maintenance'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.fetchRooms();
      }
    });
  }

  deleteRoom(room: RoomStatus) {
    if (confirm(`Are you sure you want to delete room ${room.roomNo}?`)) {
      this.roomService.deleteRoom(room.id).subscribe({
        next: (res) => {
          if (res.isSuccess) {
            this.fetchRooms();
          } else {
            alert(res.message || 'Failed to delete room');
          }
        },
        error: (err) => {
          alert('Failed to delete room');
        }
      });
    }
  }
}
