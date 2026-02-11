import { FormGroup } from "@angular/forms";

export function extractAllowedFields(form: FormGroup): string[] {
  return Object.keys(form.controls);
}
