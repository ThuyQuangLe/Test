import { TestBed } from '@angular/core/testing';

import { CarServiceTsService } from './car.service.ts.service';

describe('CarServiceTsService', () => {
  let service: CarServiceTsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarServiceTsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
