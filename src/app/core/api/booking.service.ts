import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Booking } from '../../models';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly baseUrl = 'http://localhost:4000/bookings';
  private http = inject(HttpClient);

  createBooking(bookingData: Booking): Observable<Booking> {
    return this.http.post<Booking>(this.baseUrl, bookingData);
  }
}
