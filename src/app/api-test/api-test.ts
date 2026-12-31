import {
  Component,
  OnInit,
  ChangeDetectorRef,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { RecipesApi } from '../services/recipes-api';
import { Favorites } from '../services/favorites';

import {
  Recipe,
  RecipeIngredient
} from '../models/recipe';

import { Area } from '../models/category';

// African countries represented in TheMealDB area list
const AFRICAN_COUNTRIES = new Set([
  'algeria',
  'angola',
  'benin',
  'botswana',
  'burkina faso',
  'burundi',
  'cameroon',
  'cape verde',
  'central african republic',
  'chad',
  'djibouti',
  'dr congo',
  'egypt',
  'equatorial guinea',
  'eritrea',
  'ethiopia',
  'gabon',
  'gambia',
  'ghana',
  'guinea',
  'guinea-bissau',
  'ivory coast',
  'kenya',
  'lesotho',
  'liberia',
  'libya',
  'madagascar',
  'malawi',
  'mali',
  'mauritius',
  'morocco',
  'mozambique',
  'namibia',
  'niger',
  'nigeria',
  'republic of the congo',
  'rwanda',
  'senegal',
  'seychelles',
  'sierra leone',
  'somalia',
  'south africa',
  'south sudan',
  'sudan',
  'tanzania',
  'togo',
  'tunisia',
  'uganda',
  'zambia',
  'zimbabwe'
]);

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

  // Services
  private recipesApi = inject(RecipesApi);
  private favoritesService = inject(Favorites);
  private cdr = inject(ChangeDetectorRef);

  // Recipe search
  recipes: Recipe[] = [];
  searchTerm = '';
  loading = false;
  errorMessage = '';

  // African cuisines
  africanAreas: Area[] = [];
  selectedArea = 'Cameroonian';
  areasLoading = false;

  // Recipe details
  selectedRecipe: Recipe | null = null;
  ingredients: RecipeIngredient[] = [];
  detailsLoading = false;
  detailsError = '';

  // Favorites
  favoriteRecipes: Recipe[] = [];

  ngOnInit(): void {
    this.loadFavorites();
    this.loadAfricanAreas();
  }

  // Load available African cuisines
  loadAfricanAreas(): void {

    this.areasLoading = true;

    this.recipesApi.getAreas().subscribe({

      next: (response) => {

        this.africanAreas = (response.meals ?? []).filter(area =>
          AFRICAN_COUNTRIES.has(
            (area.strCountry ?? '').trim().toLowerCase()
          )
        );

        this.areasLoading = false;

        // Start with Cameroonian recipes when available
        const cameroon = this.africanAreas.find(
          area => area.strCountry?.toLowerCase() === 'cameroon'
        );

        if (cameroon) {
          this.selectedArea = cameroon.strArea;
        } else {
          this.selectedArea =
            this.africanAreas[0]?.strArea ?? '';
        }

        this.cdr.markForCheck();

        if (this.selectedArea) {
          this.loadRecipesByArea(this.selectedArea);
        } else {
          this.errorMessage =
            'No African cuisines were returned by the API.';
        }
      },

      error: (error) => {

        console.error('CUISINE ERROR:', error);

        this.areasLoading = false;
        this.errorMessage =
          'Unable to load African cuisines. Check your internet connection.';

        this.cdr.markForCheck();
      }
    });
  }

  // Load recipes from the selected African cuisine
  loadRecipesByArea(area: string): void {

    if (!area) return;

    this.selectedArea = area;
    this.loading = true;
    this.errorMessage = '';

    this.selectedRecipe = null;
    this.ingredients = [];

    this.cdr.markForCheck();

    this.recipesApi.getMealsByArea(area).pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    ).subscribe({

      next: (response) => {

        this.recipes = response.meals ?? [];

        if (this.recipes.length === 0) {
          this.errorMessage =
            `No recipes are currently listed for ${area}. Try another cuisine.`;
        }

        console.log('Cuisine:', area);
        console.log('Recipes:', this.recipes);

        this.cdr.markForCheck();
      },

      error: (error) => {

        console.error('CUISINE RECIPE ERROR:', error);

        this.errorMessage =
          `Unable to load ${area} recipes.`;

        this.cdr.markForCheck();
      }
    });
  }

  // Search for recipes by name
  searchRecipes(): void {

    const search = this.searchTerm.trim();

    if (!search) {
      this.errorMessage = 'Enter a recipe name to search.';
      return;
    }

    this.selectedArea = '';
    this.selectedRecipe = null;
    this.ingredients = [];

    this.loading = true;
    this.errorMessage = '';

    this.cdr.markForCheck();

    this.recipesApi.searchMeals(search).pipe(
      finalize(() => {
        this.loading = false;
        this.cdr.markForCheck();
      })
    ).subscribe({

      next: (response) => {

        this.recipes = response.meals ?? [];

        if (this.recipes.length === 0) {
          this.errorMessage = 'No recipes found.';
        }

        console.log('Search results:', this.recipes);

        this.cdr.markForCheck();
      },

      error: (error) => {

        console.error('SEARCH ERROR:', error);

        this.errorMessage = 'Unable to search recipes.';

        this.cdr.markForCheck();
      }
    });
  }

  // Retrieve complete recipe details
  viewRecipeDetails(recipe: Recipe): void {

    this.detailsLoading = true;
    this.detailsError = '';

    this.selectedRecipe = null;
    this.ingredients = [];

    this.cdr.markForCheck();

    this.recipesApi.getMealById(recipe.idMeal).pipe(
      finalize(() => {
        this.detailsLoading = false;
        this.cdr.markForCheck();
      })
    ).subscribe({

      next: (response) => {

        this.selectedRecipe = response.meals?.[0] ?? null;

        if (this.selectedRecipe) {

          this.ingredients =
            this.recipesApi.getIngredients(this.selectedRecipe);

          console.log('Recipe details:', this.selectedRecipe);
          console.log('Ingredients:', this.ingredients);

        } else {

          this.detailsError = 'Recipe details not found.';

        }

        this.cdr.markForCheck();
      },

      error: (error) => {

        console.error('RECIPE DETAILS ERROR:', error);

        this.detailsError =
          'Unable to retrieve recipe details.';

        this.cdr.markForCheck();
      }
    });
  }

  // Load saved recipes
  loadFavorites(): void {

    this.favoriteRecipes =
      this.favoritesService.getFavorites();

  }

  // Save or remove a favorite
  toggleFavorite(recipe: Recipe): void {

    this.favoritesService.toggleFavorite(recipe);

    this.favoriteRecipes =
      this.favoritesService.getFavorites();

    this.cdr.markForCheck();

    console.log('Favorites:', this.favoriteRecipes);
  }

  // Check if a recipe is already saved
  isFavorite(recipe: Recipe): boolean {

    return this.favoritesService.isFavorite(recipe.idMeal);

  }

}