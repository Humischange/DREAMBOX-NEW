export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  isBestSeller?: boolean;
}

export interface Design {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: string;
}

export interface CartItem {
  id: string;
  product: Product;
  design?: Design;
  quantity: number;
  size?: string;
  color?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  credits: number;
}

// Runtime export to ensure file generation
export const TYPES_VERSION = '1.0';