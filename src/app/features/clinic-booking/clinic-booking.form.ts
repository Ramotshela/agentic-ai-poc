import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export function ClinicBookingForm(fb: FormBuilder): FormGroup {
  return fb.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', Validators.required],
    appointmentType: ['', Validators.required],
    appointmentDate: ['', Validators.required],
  });
}
