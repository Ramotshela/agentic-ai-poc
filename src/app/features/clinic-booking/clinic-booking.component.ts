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

  messages: { from: 'user' | 'agent'; text: string }[] = [];

  constructor() {
    this.form = ClinicBookingForm(this.fb);
  }

  ngOnInit() {}

  send(): void {
    if (!this.chatInput.trim()) {
      return;
    }

    this.messages.push({ from: 'user', text: this.chatInput });

    const result = this.agentService.process(this.chatInput, this.form);

    this.messages.push({ from: 'agent', text: result.reply });

    if (result.autoSubmit) {
      this.messages.push({
        from: 'agent',
        text: '✅ Booking ready to submit.',
      });
    }
    this.chatInput = '';
  }

  submit(): void {
    if (this.form.valid) {
      this.bookingService.createBooking(this.form.value).subscribe(() => {
        this.agentReply = 'Your booking has been submitted successfully.';
      });
    }
  }
}
