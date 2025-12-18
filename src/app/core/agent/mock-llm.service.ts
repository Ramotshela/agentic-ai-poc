import { Injectable } from '@angular/core';
import { BookingIntent } from './agent.types';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MockLlmService {
  interpret(input: string): Observable<BookingIntent> {
    if (input.toLocaleLowerCase().includes('dentist')) {
      return of({
        appointmentType: 'dentist',
        reply: 'Sure, booking a dentist appointment.',
      });
    }
    if (input.toLocaleLowerCase().includes('morning')) {
      return of({
        timeOfDay: 'morning',
        reply: 'Sure, morning time slot selected.',
      });
    }

    return of({ reply: 'Can you please clarify your request?' });
  }
}
