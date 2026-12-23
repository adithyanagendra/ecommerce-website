const BASE_URL = 'https://dummyjson.com';

const CATALOG_FIELDS = [
  'title',
  'price',
  'discountPercentage',
  'rating',
  'stock',
  'brand',
  'category',
  'thumbnail',
  'availabilityStatus',
  'tags',
];

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, { signal } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });

  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed with status ${response.status}`, response.status);
  }

  return response.json();
}

export async function fetchCatalog(options) {
  const params = new URLSearchParams({ limit: '0', select: CATALOG_FIELDS.join(',') });
  const data = await request(`/products?${params}`, options);
  return data.products;
}

export function fetchCategories(options) {
  return request('/products/categories', options);
}

export function fetchProduct(id, options) {
  return request(`/products/${encodeURIComponent(id)}`, options);
}
