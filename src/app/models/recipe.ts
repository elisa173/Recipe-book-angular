export interface Recipe {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;

    strCategory?: string | null;
    strArea?: string | null;
    strInstructions?: string | null;
    strYoutube?: string | null;
    strSource?: string | null;

    [key: string]: string | null | undefined;
}

export interface MealResponse{
    meals: Recipe[] | null;
}

export interface RecipeIngredient{
    ingredient: string;
    measure: string;
}