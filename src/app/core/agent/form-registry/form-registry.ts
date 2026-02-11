import { Injectable } from '@angular/core';
import { RegisteredForm } from '../../../models/registeredform.model';

@Injectable({ providedIn: 'root' })
export class FormRegistry {
  private forms = new Map<string, RegisteredForm>();

  register(form: RegisteredForm) {
    this.forms.set(form.key, form);
  }

  getForm(key: string): RegisteredForm | undefined {
    return this.forms.get(key);
  }

  getAll() {
    return Array.from(this.forms.values());
  }
}
