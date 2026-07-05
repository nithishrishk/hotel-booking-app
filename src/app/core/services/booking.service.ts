import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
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

  bookRoom(booking: BookRoomDto): Observable<any> {
    return this.http.post<any>(this.apiUrl, booking);
  }

  getMyBookings(): Observable<UserBooking[]> {
    return this.http.get<UserBooking[]>(`${this.apiUrl}/my-bookings`);
  }
}
