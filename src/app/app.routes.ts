import { Routes } from '@angular/router';
import { ClinicBookingComponent, LandingComponent } from './features';

export const routes: Routes = [
  {
    path: '',
    component: LandingComponent,
  },
  {
    path: 'bookings',
    component: ClinicBookingComponent,
  },
];
