import { FormGroup } from "@angular/forms";

export interface RegisteredForm {
  key: string;
  label: string;
  form: FormGroup;
  allowedFields: string[];
}
