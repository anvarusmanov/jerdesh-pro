export interface Ad {
  id: string;
  title: string;
  category: string;
  subCategory: string;
  city: string;
  metro: string;
  price: number;
  type: 'ad' | 'test';
  questionsCount?: number;
  durationMinutes?: number;
  rating: number;
  views: number;
  isPopular: boolean;
  image: string;
  description: string;
  authorName: string;
  authorPhone: string;
}
