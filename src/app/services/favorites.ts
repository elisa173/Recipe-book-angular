import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Recipe } from "../models/recipe";

@Injectable({
    providedIn: 'root'
})

export class Favorites {
    private storageKey = 'tastybook-favorites';

    private favoritesSubject = new BehaviorSubject<Recipe[]>(
        this.LoadFavorites()
    );

    favorites$ = this.favoritesSubject.asObservable();

    private LoadFavorites(): Recipe[] {
        try{
            const saved = localStorage.getItem(this.storageKey);
            return saved ? JSON.parse(saved) as Recipe[] : [];
        } catch {
            return [];
        }
    }

    private saveFavorites(favorites: Recipe[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(favorites));
        this.favoritesSubject.next(favorites);
    }

    getFavorites(): Recipe[] {
    return this.favoritesSubject.value;
  }

  isFavorite(id: string): boolean {
    return this.getFavorites().some(recipe => recipe.idMeal === id);
  }

  addFavorite(recipe: Recipe): void {
    if (this.isFavorite(recipe.idMeal)) return;

    this.saveFavorites([...this.getFavorites(), recipe]);
  }

  removeFavorite(id: string): void {
    const updated = this.getFavorites().filter(
      recipe => recipe.idMeal !== id
    );

    this.saveFavorites(updated);
  }

  toggleFavorite(recipe: Recipe): void {
    if (this.isFavorite(recipe.idMeal)) {
      this.removeFavorite(recipe.idMeal);
    } else {
      this.addFavorite(recipe);
    }
  }
}