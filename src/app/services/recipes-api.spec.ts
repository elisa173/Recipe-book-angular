import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { RecipesApi } from './recipes-api';

describe('RecipesApi', () => {

  let service: RecipesApi;
  let httpMock: HttpTestingController;

  const apiUrl =
    'https://www.themealdb.com/api/json/v1/1';

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        RecipesApi,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(RecipesApi);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should search recipes by name', () => {

    service.searchMeals('chicken').subscribe(response => {
      expect(response.meals?.length).toBe(1);
      expect(response.meals?.[0].strMeal).toBe('Chicken Handi');
    });

    const request = httpMock.expectOne(
      `${apiUrl}/search.php?s=chicken`
    );

    expect(request.request.method).toBe('GET');

    request.flush({
      meals: [{
        idMeal: '52772',
        strMeal: 'Chicken Handi',
        strMealThumb: 'https://example.com/chicken.jpg'
      }]
    });
  });

  it('should retrieve recipe categories', () => {

    service.getCategories().subscribe(response => {
      expect(response.categories.length).toBe(1);
      expect(response.categories[0].strCategory).toBe('Chicken');
    });

    const request = httpMock.expectOne(
      `${apiUrl}/categories.php`
    );

    request.flush({
      categories: [{
        idCategory: '1',
        strCategory: 'Chicken',
        strCategoryThumb: 'https://example.com/chicken.jpg',
        strCategoryDescription: 'Chicken recipes'
      }]
    });
  });

});