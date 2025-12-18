import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClinicBookingComponent } from './features/clinic-booking/clinic-booking.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ClinicBookingComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'agentic-ai-web-poc';
}
