import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class AgentFollowUpService {
  nextQuestion(
    form: FormGroup,
    fields: { field: string; value: string; confidence: number }[]
  ): string | null {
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
    const emailField = fields.find((f) => f.field === 'email');
    if (!form.get('email')?.value && !emailField) {
      return 'What email address should we use for confirmation?';
    }
    if (emailField && emailField.confidence < 0.75) {
      return 'The email address provided seems invalid. Could you please provide a valid email?';
    }
    return null;
  }
}
