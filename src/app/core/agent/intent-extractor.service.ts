import { inject, Injectable } from '@angular/core';
import { FieldConfidenceService } from './field-confidence.service';
import { FieldExtraction, IntentResult } from './agent.types';

@Injectable({
  providedIn: 'root',
})
export class IntentExtractorService {
  private confidence = inject(FieldConfidenceService);

  extract(input: string): IntentResult {
    const fields: FieldExtraction[] = [];
    const lower = input.toLowerCase();

    if (lower.includes('dentist')) {
      fields.push(this.buildExtraction('appointmentType', 'dentist'));
    }

    if (lower.includes('gp')) {
      fields.push(this.buildExtraction('appointmentType', 'gp'));
    }

    if (lower.includes('physio')) {
      fields.push(this.buildExtraction('appointmentType', 'physio'));
    }

    const partialEmail = input.match(/\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+)\b/);
    const fullEmail = input.match(
      /\b([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/
    );
    if (fullEmail) {
      fields.push(this.buildExtraction('email', fullEmail[0]));
    } else if (partialEmail) {
      fields.push(this.buildExtraction('email', partialEmail[0]));
    }

    const phoneMatch = input.replace(/\s/g, '').match(/\+?\d{10,13}/);
    if (phoneMatch) {
      fields.push(this.buildExtraction('phone', phoneMatch[0]));
    }

    const nameMatch = lower.match(/my name is (\w+\s\w+)/i);
    if (nameMatch) {
      fields.push(this.buildExtraction('name', nameMatch[1]));
    }

    const dateMatch = input.match(/\d{4}-\d{2}-\d{2}/);
    if (dateMatch) {
      fields.push(this.buildExtraction('appointmentDate', dateMatch[0]));
    }

    if (lower.includes('tomorrow')) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      fields.push(
        this.buildExtraction(
          'appointmentDate',
          tomorrow.toISOString().substring(0, 10)
        )
      );
    }
    
    if (/show|view|get.*booking/i.test(input)) {
      fields.push({
        field: 'intent',
        value: 'view_bookings',
        confidence: 0.95,
      });
    }

    return {
      fields,
    };
  }

  private buildExtraction(field: string, value: string): FieldExtraction {
    return {
      field,
      value,
      confidence: this.confidence.score(field, value),
    };
  }
}
