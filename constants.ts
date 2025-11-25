import { Product, Design, User } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Creator',
  email: 'alex@example.com',
  credits: 450
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Unisex Hoodie',
    price: 45.00,
    image: '/assets/products/HOODIE.png',
    category: 'Apparel',
    isBestSeller: true
  },
  {
    id: 'p2',
    name: 'Classic Snapback Hat',
    price: 28.00,
    image: '/assets/products/Hat.png',
    category: 'Accessories'
  },
  {
    id: 'p3',
    name: 'Ceramic Mug (11oz)',
    price: 15.00,
    image: '/assets/products/mug.png',
    category: 'Home & Living'
  },
  {
    id: 'p4',
    name: 'Tough Phone Case',
    price: 22.00,
    image: '/assets/products/phone-case.png',
    category: 'Accessories'
  }
];

export const RECENT_DESIGNS: Design[] = [
  {
    id: 'd1',
    imageUrl: 'https://picsum.photos/300/300?random=10',
    prompt: 'Cyberpunk cat riding a neon skateboard',
    createdAt: '2025-05-15'
  },
  {
    id: 'd2',
    imageUrl: 'https://picsum.photos/300/300?random=11',
    prompt: 'Abstract watercolor landscape with mountains',
    createdAt: '2025-05-14'
  },
  {
    id: 'd3',
    imageUrl: 'https://picsum.photos/300/300?random=12',
    prompt: 'Minimalist geometric patterns, pastel colors',
    createdAt: '2025-05-10'
  }
];