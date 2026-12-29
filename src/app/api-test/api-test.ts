import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecipesApi } from '../services/recipes-api';
import { Recipe, RecipeIngredient } from '../models/recipe';

@Component({
  selector: 'app-api-test',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './api-test.html',
  styleUrl: './api-test.css'
})
export class ApiTest implements OnInit {

  private recipesApi = inject(RecipesApi);

  recipes: Recipe[] = [];
  searchTerm = 'chicken';
  loading = false;
  errorMessage = '';

  selectedRecipe: Recipe | null = null;
  ingredients: RecipeIngredient[] = [];
  detailsLoading = false;
  detailsError = '';

  ngOnInit(): void {
    this.searchRecipes();
  }

  searchRecipes(): void {
    this.loading = true;
    this.errorMessage = '';

    this.recipesApi.searchMeals(this.searchTerm).subscribe({
      next: (response) => {
        this.recipes = response.meals ?? [];
        this.loading = false;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to retrieve recipes.';
        this.loading = false;
      }
    });
  }

  viewRecipeDetails(recipe: Recipe): void {
  this.detailsLoading = true;
  this.detailsError = '';
  this.selectedRecipe = null;
  this.ingredients = [];

  this.recipesApi.getMealById(recipe.idMeal).subscribe({
    next: (response) => {
      this.selectedRecipe = response.meals?.[0] ?? null;

      if (this.selectedRecipe) {
        this.ingredients =
          this.recipesApi.getIngredients(this.selectedRecipe);
      } else {
        this.detailsError = 'Recipe details not found.';
      }

      this.detailsLoading = false;
    },
    error: (error) => {
      console.error(error);
      this.detailsError = 'Unable to retrieve recipe details.';
      this.detailsLoading = false;
    }
  });
}
}
