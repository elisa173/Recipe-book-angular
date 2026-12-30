// Represents one recipe category from TheMealDB
export interface Category {

  idCategory: string;

  strCategory: string;

  strCategoryThumb: string;

  strCategoryDescription: string;

}

// Represents the response returned by TheMealDB
export interface CategoryResponse {

  categories: Category[];

}