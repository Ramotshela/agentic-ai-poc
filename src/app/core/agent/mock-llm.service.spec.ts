/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { MockLlmService } from './mock-llm.service';

describe('Service: MockLlm', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MockLlmService]
    });
  });

  it('should ...', inject([MockLlmService], (service: MockLlmService) => {
    expect(service).toBeTruthy();
  }));
});
