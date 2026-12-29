import { TestBed } from '@angular/core/testing';
import { Favorites } from './favorites';
import { Recipe } from '../models/recipe';

describe('Favorites', () => {

  let service: Favorites;

  const recipe: Recipe = {
    idMeal: '52772',
    strMeal: 'Chicken Handi',
    strMealThumb: 'https://example.com/chicken.jpg'
  };

  beforeEach(() => {

    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [Favorites]
    });

    service = TestBed.inject(Favorites);

  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a recipe to favorites', () => {

    service.addFavorite(recipe);

    expect(service.getFavorites().length).toBe(1);
    expect(service.isFavorite('52772')).toBe(true);

  });

  it('should remove a recipe from favorites', () => {

    service.addFavorite(recipe);
    service.removeFavorite('52772');

    expect(service.getFavorites().length).toBe(0);
  });

  it('should prevent duplicate favorites', () => {

    service.addFavorite(recipe);
    service.addFavorite(recipe);

    expect(service.getFavorites().length).toBe(1);
  });

  it('should save favorites in localStorage', () => {

    service.addFavorite(recipe);

    const saved = JSON.parse(
      localStorage.getItem('tastybook-favorites') || '[]'
    );

    expect(saved.length).toBe(1);
    expect(saved[0].idMeal).toBe('52772');
  });

});