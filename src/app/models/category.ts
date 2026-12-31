export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface CategoryResponse {
  categories: Category[];
}

// Represents a cuisine or country available in TheMealDB
export interface Area {
  strArea: string;
  strCountry?: string;
}

// Response containing all available cuisines
export interface AreaResponse {
  meals: Area[] | null;
}