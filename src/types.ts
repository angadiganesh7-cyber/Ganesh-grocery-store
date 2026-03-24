export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  unit: string;
  rating: number;
  reviews: number;
  isFresh?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  itemCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
