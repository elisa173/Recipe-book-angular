import { TestBed } from '@angular/core/testing';
import { RecipesApi } from './recipes-api';

describe('RecipesApi', () => {
  let service: RecipesApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecipesApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
