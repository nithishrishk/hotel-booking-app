import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { RoomsListComponent } from './features/owner/rooms-list/rooms-list.component';
import { BookRoomComponent } from './features/customer/book-room/book-room.component';
import { MyBookingsComponent } from './features/customer/my-bookings/my-bookings.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  
  // Owner Routes
  { path: 'owner/rooms', component: RoomsListComponent, canActivate: [authGuard], data: { roles: ['Owner'] } },
  
  // Customer Routes
  { path: 'customer/book-room', component: BookRoomComponent, canActivate: [authGuard], data: { roles: ['Customer'] } },
  { path: 'customer/my-bookings', component: MyBookingsComponent, canActivate: [authGuard], data: { roles: ['Customer'] } },
  
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
