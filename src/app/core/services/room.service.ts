import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Result } from '../models/result.model';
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

  getRoomsStatus(date: string): Observable<Result<RoomStatus[]>> {
    return this.http.post<Result<RoomStatus[]>>(`${this.apiUrl}/status?date=${date}`, null);
  }

  addRoom(room: AddRoomDto): Observable<Result<boolean>> {
    return this.http.post<Result<boolean>>(`${this.apiUrl}/add-room`, room);
  }

  updateRoom(id: number, data: { roomType: string, isActive: boolean, roomStatus: string }): Observable<Result<boolean>> {
    return this.http.post<Result<boolean>>(`${this.apiUrl}/update-room/${id}`, data);
  }

  deleteRoom(id: number): Observable<Result<string>> {
    return this.http.post<Result<string>>(`${this.apiUrl}/delete-room/${id}`, null);
  }
}
