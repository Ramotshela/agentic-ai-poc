import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { AssistantService, BookingService, extractAllowedFields, UiAgentService } from '../../core';
import { ClinicBookingForm } from './clinic-booking.form';
import { CommonModule } from '@angular/common';
import { FormRegistry } from '../../core/agent/form-registry/form-registry';
import { AiFormFillResponse } from '../../models/types/assistant.types';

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
  registry = inject(FormRegistry);
  form: FormGroup;
  chatInput = '';
  agentReply = '';
  text = '';
  messages: { from: 'user' | 'agent'; text: string }[] = [];
  assistant=inject(AssistantService);
  activeFormKey = 'appointment-form-details';
  router: any;

  constructor() {
    this.form = ClinicBookingForm(this.fb);
  }

  ngOnInit() {
    this.registry.register({
      key: 'appointment-form-details',
      label: 'Appointment Form Details',
      form: this.form,
      allowedFields: extractAllowedFields(this.form),
    });
  }
  applyAiResponse(response: AiFormFillResponse) {
    const registered = this.registry.getForm(response.formKey);
    if (!registered || !response.fields) return;

    Object.entries(response.fields).forEach(([field, value]) => {
      if (
        registered.allowedFields.includes(field) &&
        !registered.form.get(field)?.value
      ) {
        registered.form.get(field)?.patchValue(value);
      }
    });
  }
  sending() {
    this.assistant
      .sendMessage(this.chatInput, {
        activeForm: this.activeFormKey,
        allowedFields: extractAllowedFields(this.form),
        disabledReasons: this.getDisabledReasons(),
      })
      .subscribe((response:AiFormFillResponse) => {
        if (response.fields) {
          this.applyAiResponse(response);
        } else if (response.clarification) {
          this.text=response.clarification;
          //this.messages.push(response.clarification);
        }
        else if (response.explanation) {
          this.text=response.explanation;
          //this.messages.push(response.explanation);
        }

        // if (res.navigation) {
        //   this.router.navigate([PAGE_MAP[res.navigation.page]]);
        // }
      });
  }

  getDisabledReasons() {
    return Object.entries(this.form.controls)
      .filter(([_, c]) => c.invalid)
      .flatMap(([field, c]) =>
        Object.keys(c.errors || {}).map((rule) => ({ field, rule })),
      );
  }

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
