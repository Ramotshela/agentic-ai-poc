import { Observable } from 'rxjs';
import { BookingIntent } from './agent.types';

export abstract class LlmAdapter {
  abstract interpret(input: string): Observable<BookingIntent>;
}
