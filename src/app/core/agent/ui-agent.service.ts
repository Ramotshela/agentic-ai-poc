import { inject, Injectable } from '@angular/core';
import { MockLlmService } from './mock-llm.service';
import { FormGroup } from '@angular/forms';
import { map, Observable } from 'rxjs';
import { AgentResult } from '../../models';

@Injectable({
  providedIn: 'root',
})
export class UiAgentService {
  llmService = inject(MockLlmService);

  handleUserinput(input: string, form: FormGroup): Observable<AgentResult> {
    return this.llmService.interpret(input).pipe(
      map((intent) => {
        if (intent.appointmentType) {
          form.patchValue({ appointmentType: intent.appointmentType });
        }

        return {
          reply: intent.reply,
          patch: intent.appointmentType
            ? { appointmentType: intent.appointmentType }
            : undefined,
        };
      })
    );
  }
}
