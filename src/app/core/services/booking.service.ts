import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Result } from '../models/result.model';
import { environment } from '../../../environments/environment';

export interface BookRoomDto {
  fromDate: string;
  toDate: string;
  roomType: string;
}

export interface UserBooking {
  bookingId: number;
  roomNo: string;
  roomType: string;
  fromDate: string;
  toDate: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private apiUrl = environment.apiUrl + '/Bookings';

  constructor(private http: HttpClient) { }

  bookRoom(booking: BookRoomDto): Observable<Result<boolean>> {
    return this.http.post<Result<boolean>>(`${this.apiUrl}/book-room`, booking);
  }

  getMyBookings(): Observable<Result<UserBooking[]>> {
    return this.http.post<Result<UserBooking[]>>(`${this.apiUrl}/my-bookings`, null);
  }
}
