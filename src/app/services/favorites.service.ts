import { Injectable } from "@angular/core";
import { Recipe } from "../models/recipe";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class FavoritesService {

    private storageKey = 'favoriteRecipes';
    private favoritesSubject = new BehaviorSubject<Recipe[]>(this.loadFavorites());
    favorites$ = this.favoritesSubject.asObservable();

    //Load favorites from localStorage
    private loadFavorites(): Recipe[]{

        if (typeof localStorage === 'undefined') {
            return [];
        }

        try {
            const saved = localStorage.getItem(this.storageKey);
            if (!saved) {
                return [];
            }

        const parsed: unknown = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed as Recipe[] : [];
    } catch {
        return [];
    }
}

// Save favorites to localStorage

private saveFavorites(favorites: Recipe[]): void {

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify(favorites)
      );
    }

    this.favoritesSubject.next(favorites);
  }

  // Get all favorites
  getFavorites(): Recipe[] {
    return this.favoritesSubject.value;
  }

  // Check if a recipe is already a favorite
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

  // Add or remove a favorite
  toggleFavorite(recipe: Recipe): void {

    if (this.isFavorite(recipe.idMeal)) {
      this.removeFavorite(recipe.idMeal);
    } else {
      this.addFavorite(recipe);
    }
  }
}