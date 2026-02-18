
export interface ACProduct {
  id: string;
  brand: string;
  starRating: number;
  warranty: string;
  coolingCapacity: string;
  price: number;
  type: 'Split' | 'Window';
  features: string[];
  imageUrl: string;
}

export type SortOption = 'price-low' | 'price-high' | 'rating' | 'capacity';
