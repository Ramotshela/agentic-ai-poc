import { TestBed } from '@angular/core/testing';

import { NavigationAgentService } from './navigation-agent.service';

describe('NavigationAgentService', () => {
  let service: NavigationAgentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NavigationAgentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
