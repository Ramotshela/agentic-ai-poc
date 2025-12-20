/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { FieldConfidenceService } from './field-confidence.service';

describe('Service: FieldConfidence', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FieldConfidenceService]
    });
  });

  it('should ...', inject([FieldConfidenceService], (service: FieldConfidenceService) => {
    expect(service).toBeTruthy();
  }));
});
