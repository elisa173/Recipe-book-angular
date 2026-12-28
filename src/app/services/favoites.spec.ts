import { TestBed } from '@angular/core/testing';
import { Favoites } from './favoites';

describe('Favoites', () => {
  let service: Favoites;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Favoites);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
