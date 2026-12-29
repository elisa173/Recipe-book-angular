import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecipesApi } from '../services/recipes-api';
import { Recipe } from '../models/recipe';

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
}
