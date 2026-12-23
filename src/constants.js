export const STORE_NAME = 'Cartora';

export const STORAGE_KEYS = {
  cart: 'cartora:cart',
  wishlist: 'cartora:wishlist',
  orders: 'cartora:orders',
};

export const FREE_SHIPPING_THRESHOLD = 100;
export const TAX_RATE = 0.08;

export const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    label: 'Standard delivery',
    description: 'Arrives in 3-5 business days',
    fee: 9.99,
    days: 5,
  },
  {
    id: 'express',
    label: 'Express delivery',
    description: 'Arrives in 1-2 business days',
    fee: 19.99,
    days: 2,
  },
];

export const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Cash on delivery',
    description: 'Pay in cash when your order arrives.',
  },
  {
    id: 'upi',
    label: 'UPI',
    description: 'Simulated UPI payment. No UPI ID is needed.',
  },
  {
    id: 'card',
    label: 'Credit or debit card',
    description: 'Simulated card payment. No card details are needed.',
  },
];

export const PAGE_SIZE = 12;

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Biggest Discount' },
];

export const RATING_OPTIONS = [4.5, 4, 3.5, 3];
