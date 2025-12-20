import { inject, Injectable } from '@angular/core';
import { MockLlmService } from './mock-llm.service';
import { FormGroup } from '@angular/forms';
import { map, Observable } from 'rxjs';
import { AgentResult } from '../../models';
import { IntentExtractorService } from './intent-extractor.service';
import { AgentFollowUpService } from './agent-followup.service';

@Injectable({
  providedIn: 'root',
})
export class UiAgentService {
  llmService = inject(MockLlmService);
  private extractor = inject(IntentExtractorService);
  private followup = inject(AgentFollowUpService);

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

  process(input: string, form: FormGroup): AgentResult {
    const intent = this.extractor.extract(input);

    intent.fields.forEach((f) => {
      if (f.confidence > 0.75) {
        form.patchValue({ [f.field]: f.value });
      }
    });

    const next = this.followup.nextQuestion(form, intent.fields);
    return {
      reply: next ?? 'Everything looks good. Shall I confirm the booking?',
      autoSubmit: !next,
      extracted: intent.fields
    };
  }
}
