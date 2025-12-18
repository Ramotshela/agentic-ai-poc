/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { UiAgentService } from './ui-agent.service';

describe('Service: UiAgent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UiAgentService]
    });
  });

  it('should ...', inject([UiAgentService], (service: UiAgentService) => {
    expect(service).toBeTruthy();
  }));
});
