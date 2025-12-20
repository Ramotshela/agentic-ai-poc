import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { BookingService, UiAgentService } from '../../core';
import { ClinicBookingForm } from './clinic-booking.form';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clinic-booking',
  templateUrl: './clinic-booking.component.html',
  styleUrls: ['./clinic-booking.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  standalone: true,
})
export class ClinicBookingComponent implements OnInit {
  fb = inject(FormBuilder);
  agentService = inject(UiAgentService);
  bookingService = inject(BookingService);

  form: FormGroup;
  chatInput = '';
  agentReply = '';

  constructor() {
    this.form = ClinicBookingForm(this.fb);
  }

  ngOnInit() {}

  handleChat(): void {
    this.agentService
      .handleUserinput(this.chatInput, this.form)
      .subscribe((result) => {
        this.agentReply = result.reply;
      });
  }

  submit(): void {
    if (this.form.invalid) {
      this.bookingService.createBooking(this.form.value).subscribe(() => {
        this.agentReply = 'Your booking has been submitted successfully.';
      });
    }
  }
}
