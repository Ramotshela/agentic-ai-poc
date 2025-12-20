/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { IntentExtractorService } from './intent-extractor.service';

describe('Service: IntentExtractor', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [IntentExtractorService]
    });
  });

  it('should ...', inject([IntentExtractorService], (service: IntentExtractorService) => {
    expect(service).toBeTruthy();
  }));
});
