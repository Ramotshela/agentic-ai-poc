import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { FieldExtraction } from './agent.types';

@Injectable({
  providedIn: 'root',
})
export class NavigationAgentService {
  router = inject(Router);

  handleNavigation(fields: FieldExtraction[]) {
    const intent = fields.find((f) => f.field === 'intent')?.value;
    if (intent === 'view_bookings') {
      this.router.navigate(['/bookings']);
      return 'Sure — here are your bookings.';
    }
    return null;
  }
}
