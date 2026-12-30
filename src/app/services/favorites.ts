import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Recipe } from '../models/recipe';

@Injectable({
  providedIn: 'root'
})
export class Favorites {

  // Key used to store favorites in the browser
  private readonly storageKey = 'tastybook-favorites';

  // Load saved recipes when the service is initialized
  private favoritesSubject = new BehaviorSubject<Recipe[]>(
    this.loadFavorites()
  );

  // Observable for components that want to follow favorite changes
  readonly favorites$ = this.favoritesSubject.asObservable();

  // Retrieve favorites from localStorage
  private loadFavorites(): Recipe[] {

    try {

      if (typeof localStorage === 'undefined') {
        return [];
      }

      const saved = localStorage.getItem(this.storageKey);

      if (!saved) {
        return [];
      }

      const parsed: unknown = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed as Recipe[] : [];

    } catch (error) {

      console.error('Unable to load favorites:', error);

      return [];

    }
  }

  // Save favorites in localStorage and update subscribers
  private saveFavorites(favorites: Recipe[]): void {

    this.favoritesSubject.next(favorites);

    try {

      if (typeof localStorage !== 'undefined') {

        localStorage.setItem(
          this.storageKey,
          JSON.stringify(favorites)
        );

      }

    } catch (error) {

      console.error('Unable to save favorites:', error);

    }
  }

  // Return all saved recipes
  getFavorites(): Recipe[] {

    return [...this.favoritesSubject.value];

  }

  // Check whether a recipe is already saved
  isFavorite(id: string): boolean {

    return this.getFavorites().some(
      recipe => recipe.idMeal === id
    );

  }

  // Add a recipe to favorites
  addFavorite(recipe: Recipe): void {

    if (this.isFavorite(recipe.idMeal)) {
      return;
    }

    const updatedFavorites = [
      ...this.getFavorites(),
      recipe
    ];

    this.saveFavorites(updatedFavorites);

  }

  // Remove a recipe from favorites
  removeFavorite(id: string): void {

    const updatedFavorites = this.getFavorites().filter(
      recipe => recipe.idMeal !== id
    );

    this.saveFavorites(updatedFavorites);

  }

  // Add or remove a recipe automatically
  toggleFavorite(recipe: Recipe): void {

    if (this.isFavorite(recipe.idMeal)) {

      this.removeFavorite(recipe.idMeal);

    } else {

      this.addFavorite(recipe);

    }

  }

}