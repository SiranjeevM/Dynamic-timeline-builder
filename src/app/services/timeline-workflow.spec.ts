import { TestBed } from '@angular/core/testing';

import { TimelineWorkflow } from './timeline-workflow';

describe('TimelineWorkflow', () => {
  let service: TimelineWorkflow;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TimelineWorkflow);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
