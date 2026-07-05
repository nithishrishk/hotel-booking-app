import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface RoomStatus {
  id: number;
  roomNo: string;
  roomType: string;
  isAC: boolean;
  price: number;
  isActive: boolean;
  status: string;
}

export interface AddRoomDto {
  roomNo: string;
  roomType: string;
  isAC: boolean;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class RoomService {
  private apiUrl = environment.apiUrl + '/Rooms';

  constructor(private http: HttpClient) { }

  getRoomsStatus(date: string): Observable<RoomStatus[]> {
    return this.http.get<RoomStatus[]>(`${this.apiUrl}/status?date=${date}`);
  }

  addRoom(room: AddRoomDto): Observable<any> {
    return this.http.post<any>(this.apiUrl, room);
  }

  updateRoom(id: number, data: { roomType: string, isActive: boolean, roomStatus: string }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  deleteRoom(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
