import {
  Component,
  OnInit,
  ChangeDetectorRef,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { RecipesApi } from '../services/recipes-api';
import { Favorites } from '../services/favorites';

import {
  Recipe,
  RecipeIngredient
} from '../models/recipe';

@Component({
  selector: 'app-api-test',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './api-test.html',
  styleUrl: './api-test.css'
})
export class ApiTest implements OnInit {

  // Inject services
  private recipesApi = inject(RecipesApi);
  private favoritesService = inject(Favorites);
  private cdr = inject(ChangeDetectorRef);

  // Recipe search
  recipes: Recipe[] = [];
  searchTerm = 'chicken';
  loading = false;
  errorMessage = '';

  // Recipe details
  selectedRecipe: Recipe | null = null;
  ingredients: RecipeIngredient[] = [];
  detailsLoading = false;
  detailsError = '';

  // Favorites
  favoriteRecipes: Recipe[] = [];

  // Initialize the component
  ngOnInit(): void {
    this.loadFavorites();
    this.searchRecipes();
  }

  // Search recipes using TheMealDB
  searchRecipes(): void {

    const search = this.searchTerm.trim();

    if (!search) {
      this.errorMessage = 'Please enter a recipe name.';
      this.recipes = [];
      this.cdr.detectChanges();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.cdr.detectChanges();

    this.recipesApi.searchMeals(search).subscribe({

      next: (response) => {

        this.recipes = response.meals ?? [];
        this.loading = false;

        console.log('Recipes retrieved:', this.recipes);

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('SEARCH ERROR:', error);

        this.errorMessage = 'Unable to load recipes. Check your internet connection.';
        this.loading = false;

        this.cdr.detectChanges();
      }

    });
  }

  // Retrieve complete recipe details
  viewRecipeDetails(recipe: Recipe): void {

    console.log('Selected recipe:', recipe);

    this.detailsLoading = true;
    this.detailsError = '';

    // Clear the previous details while loading
    this.selectedRecipe = null;
    this.ingredients = [];

    this.cdr.detectChanges();

    this.recipesApi.getMealById(recipe.idMeal).subscribe({

      next: (response) => {

        console.log('Recipe details response:', response);

        this.selectedRecipe = response.meals?.[0] ?? null;

        if (this.selectedRecipe) {

          // Extract ingredients and measurements
          this.ingredients =
            this.recipesApi.getIngredients(this.selectedRecipe);

          console.log('Selected recipe:', this.selectedRecipe);
          console.log('Ingredients:', this.ingredients);

        } else {

          this.detailsError = 'Recipe details were not found.';

        }

        this.detailsLoading = false;

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('RECIPE DETAILS ERROR:', error);

        this.detailsError =
          'Unable to retrieve recipe details. Please try again.';

        this.detailsLoading = false;

        this.cdr.detectChanges();
      }

    });
  }

  // Load saved favorites
  loadFavorites(): void {

    this.favoriteRecipes =
      this.favoritesService.getFavorites();

    this.cdr.detectChanges();
  }

  // Add or remove a favorite
  toggleFavorite(recipe: Recipe): void {

    this.favoritesService.toggleFavorite(recipe);

    this.favoriteRecipes =
      this.favoritesService.getFavorites();

    console.log('Updated favorites:', this.favoriteRecipes);

    this.cdr.detectChanges();
  }

  // Check whether a recipe is already a favorite
  isFavorite(recipe: Recipe): boolean {

    return this.favoritesService.isFavorite(recipe.idMeal);
  }

}