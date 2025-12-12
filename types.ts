export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  mrp: number;
  discount: number; // percentage or fixed amount logic handling
  rating: number;
  reviewCount: number;
  packSize?: string;
  isBestDeal?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  subcategories?: string[];
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Delivered' | 'Refunded' | 'Cancelled' | 'In Transit';
  items: { name: string; image: string }[];
}

export enum Tab {
  HOME = 'Home',
  CATEGORY = 'Category',
  ORDERS = 'Orders',
  PROFILE = 'Profile' // Profile accessed via user icon usually, or settings
}