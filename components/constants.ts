import { Product, Category, Order } from '../types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Rashan', image: 'https://picsum.photos/100/100?random=1' },
  { id: '2', name: 'Men\'s', image: 'https://picsum.photos/100/100?random=2' },
  { id: '3', name: 'Women\'s', image: 'https://picsum.photos/100/100?random=3' },
  { id: '4', name: 'Footwear', image: 'https://picsum.photos/100/100?random=4' },
  { id: '5', name: 'Kids', image: 'https://picsum.photos/100/100?random=5' },
  { id: '6', name: 'Kitchen', image: 'https://picsum.photos/100/100?random=6' },
  { id: '7', name: 'Electronics', image: 'https://picsum.photos/100/100?random=7' },
  { id: '8', name: 'Home', image: 'https://picsum.photos/100/100?random=8' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Cotton Solid Arm Sleeves for Men & Women, Black',
    image: 'https://picsum.photos/200/200?random=10',
    price: 59,
    mrp: 299,
    discount: 80,
    rating: 4.0,
    reviewCount: 559,
    packSize: 'Set of 1',
    isBestDeal: true
  },
  {
    id: 'p2',
    name: 'Digital Watch Combo for Kids, Pack of 2, Multi...',
    image: 'https://picsum.photos/200/200?random=11',
    price: 149,
    mrp: 599,
    discount: 75,
    rating: 3.4,
    reviewCount: 1700,
    packSize: 'Pack of 2'
  },
  {
    id: 'p3',
    name: 'GLITTER Large Grip Gloves, (Yellow)',
    image: 'https://picsum.photos/200/200?random=12',
    price: 49,
    mrp: 149,
    discount: 67,
    rating: 3.5,
    reviewCount: 81,
    packSize: 'Pack of 1'
  },
  {
    id: 'p4',
    name: 'Square Dial Analog Watch for Kids, White',
    image: 'https://picsum.photos/200/200?random=13',
    price: 79,
    mrp: 499,
    discount: 84,
    rating: 3.9,
    reviewCount: 361,
    packSize: 'Pack of 1'
  },
  {
    id: 'p5',
    name: 'Good Vibes Mild Steel Pipe Grass Broom, Pack ...',
    image: 'https://picsum.photos/200/200?random=14',
    price: 69,
    mrp: 199,
    discount: 65,
    rating: 3.4,
    reviewCount: 3200,
    packSize: 'Pack of 1'
  },
  {
    id: 'p6',
    name: 'P47 6H Battery Backup Headphone, Black',
    image: 'https://picsum.photos/200/200?random=15',
    price: 229,
    mrp: 999,
    discount: 77,
    rating: 3.7,
    reviewCount: 4400,
    packSize: 'Black'
  }
];

export const ORDERS: Order[] = [
  {
    id: '#104127603',
    date: '23 Nov, 2025',
    total: 207.61,
    status: 'Delivered',
    items: [{ name: 'Toothbrush', image: 'https://picsum.photos/50/50?random=20' }]
  },
  {
    id: '#104127605',
    date: '23 Nov, 2025',
    total: 69.54,
    status: 'Delivered',
    items: [{ name: 'Face Wash', image: 'https://picsum.photos/50/50?random=21' }]
  },
  {
    id: '#32219281',
    date: '20 Oct, 2025',
    total: 103.33,
    status: 'Refunded',
    items: [{ name: 'Digital Watch', image: 'https://picsum.photos/50/50?random=22' }]
  }
];