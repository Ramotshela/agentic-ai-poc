import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class AgentFollowUpService {
  nextQuestion(form: FormGroup): string | null {
    if (form.get('appointmentType')?.invalid) {
      return 'What type of appointment you would like to book? (e.g., dentist, GP).';
    }
    if (form.get('appointmentDate')?.invalid) {
      return 'What is your preferred appointment date? (YYYY-MM-DD).';
    }
    if (form.get('name')?.invalid) {
      return 'May I have your full name?';
    }
    if (form.get('phone')?.invalid) {
      return 'What is the best phone number to reach you on?';
    }
    if (form.get('email')?.invalid) {
      return 'What email address should we use for confirmation?';
    }
    return null;
  }
}
