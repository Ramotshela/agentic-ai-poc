/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { AgentFollowupService } from './agent-followup.service';

describe('Service: AgentFollowup', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AgentFollowupService]
    });
  });

  it('should ...', inject([AgentFollowupService], (service: AgentFollowupService) => {
    expect(service).toBeTruthy();
  }));
});
