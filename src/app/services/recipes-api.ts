import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Recipe,
  MealResponse,
  RecipeIngredient
} from '../models/recipe';

import {
  CategoryResponse,
  AreaResponse
} from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class RecipesApi {

  private http = inject(HttpClient);

  private readonly apiUrl =
    'https://www.themealdb.com/api/json/v1/1';

  // Search recipes by name
  searchMeals(name: string): Observable<MealResponse> {
    const searchTerm = encodeURIComponent(name.trim());

    return this.http.get<MealResponse>(
      `${this.apiUrl}/search.php?s=${searchTerm}`
    );
  }

  // Retrieve complete recipe details
  getMealById(id: string): Observable<MealResponse> {
    return this.http.get<MealResponse>(
      `${this.apiUrl}/lookup.php?i=${encodeURIComponent(id)}`
    );
  }

  // Retrieve recipes by category
  getMealsByCategory(category: string): Observable<MealResponse> {
    return this.http.get<MealResponse>(
      `${this.apiUrl}/filter.php?c=${encodeURIComponent(category)}`
    );
  }

  // Retrieve all available cuisines and countries
  getAreas(): Observable<AreaResponse> {
    return this.http.get<AreaResponse>(
      `${this.apiUrl}/list.php?a=list`
    );
  }

  // Retrieve recipes by cuisine or country
  getMealsByArea(area: string): Observable<MealResponse> {
    return this.http.get<MealResponse>(
      `${this.apiUrl}/filter.php?a=${encodeURIComponent(area)}`
    );
  }

  // Retrieve all recipe categories
  getCategories(): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(
      `${this.apiUrl}/categories.php`
    );
  }

  // Search recipes by first letter
  getMealsByFirstLetter(letter: string): Observable<MealResponse> {
    return this.http.get<MealResponse>(
      `${this.apiUrl}/search.php?f=${encodeURIComponent(letter)}`
    );
  }

  // Search recipes by ingredient
  getMealsByIngredient(ingredient: string): Observable<MealResponse> {
    return this.http.get<MealResponse>(
      `${this.apiUrl}/filter.php?i=${encodeURIComponent(ingredient)}`
    );
  }

  // Extract ingredients and measurements
  getIngredients(recipe: Recipe): RecipeIngredient[] {

    const ingredients: RecipeIngredient[] = [];

    for (let i = 1; i <= 20; i++) {

      const ingredient =
        recipe[`strIngredient${i}`]?.trim() ?? '';

      const measure =
        recipe[`strMeasure${i}`]?.trim() ?? '';

      if (ingredient) {
        ingredients.push({
          ingredient,
          measure
        });
      }
    }

    return ingredients;
  }

}