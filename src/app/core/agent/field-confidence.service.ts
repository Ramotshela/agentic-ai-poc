import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FieldConfidenceService {
  score(field: string, value: string): number {
    switch (field) {
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 0.95 : 0.3;

      case 'phone':
        return /^\+?\d{10,13}$/.test(value) ? 0.9 : 0.4;

      case 'name':
        return value.trim().length >= 2 ? 0.9 : 0.5;

      case 'appointmentDate':
        return /^\d{4}-\d{2}-\d{2}$/.test(value) ? 0.9 : 0.6;

      case 'appointmentType':
        return ['dentist', 'gp', 'physio'].includes(value) ? 0.9 : 0.3;

      default:
        return 0.5;
    }
  }
}
