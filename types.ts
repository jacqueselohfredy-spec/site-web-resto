
export interface MenuItem {
  id: string;
  title: string;
  description: string;
  category: string;
  price: string;
  imageUrl: string;
  isSpecialty?: boolean;
}

export interface Recommendation {
  dish: string;
  description: string;
  pairing: string;
  reasoning: string;
}

/**
 * Added Movie interface to fix compilation error in MovieCard.tsx
 * This resolves the reported error: Module '"../types"' has no exported member 'Movie'.
 */
export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  rating: number;
  releaseDate: string;
}
