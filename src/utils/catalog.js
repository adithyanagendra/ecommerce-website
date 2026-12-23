import { PAGE_SIZE, SORT_OPTIONS } from '../constants';
import { getFinalPrice } from './pricing';

export const DEFAULT_FILTERS = {
  query: '',
  category: '',
  minPrice: null,
  maxPrice: null,
  minRating: null,
  sort: 'featured',
  page: 1,
};

const SORT_VALUES = new Set(SORT_OPTIONS.map((option) => option.value));

const comparators = {
  'price-asc': (a, b) => getFinalPrice(a) - getFinalPrice(b),
  'price-desc': (a, b) => getFinalPrice(b) - getFinalPrice(a),
  rating: (a, b) => b.rating - a.rating,
  discount: (a, b) => b.discountPercentage - a.discountPercentage,
};

function tokenize(query) {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function getSearchText(product) {
  return [product.title, product.brand, product.category.replaceAll('-', ' '), ...(product.tags ?? [])]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function matchesTerms(product, terms) {
  if (terms.length === 0) return true;
  const text = getSearchText(product);
  return terms.every((term) => text.includes(term));
}

export function filterProducts(
  products,
  { query = '', category = '', minPrice = null, maxPrice = null, minRating = null } = {},
) {
  const terms = tokenize(query);

  return products.filter((product) => {
    const price = getFinalPrice(product);
    return (
      matchesTerms(product, terms) &&
      (!category || product.category === category) &&
      (minPrice === null || price >= minPrice) &&
      (maxPrice === null || price <= maxPrice) &&
      (minRating === null || product.rating >= minRating)
    );
  });
}

export function sortProducts(products, sort = 'featured') {
  const compare = comparators[sort];
  return compare ? [...products].sort(compare) : [...products];
}

export function searchProducts(products, query, limit = 6) {
  const terms = tokenize(query);
  if (terms.length === 0) return [];

  const phrase = terms.join(' ');
  const getScore = (product) => {
    const title = product.title.toLowerCase();
    if (title.startsWith(phrase)) return 2;
    return title.includes(phrase) ? 1 : 0;
  };

  return products
    .filter((product) => matchesTerms(product, terms))
    .map((product) => ({ product, score: getScore(product) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ product }) => product);
}

export function paginate(items, page = 1, pageSize = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: currentPage,
    totalPages,
    start,
    end: Math.min(start + pageSize, items.length),
  };
}

export function getPageRange(current, total, siblings = 1) {
  const range = [];

  for (let page = 1; page <= total; page += 1) {
    const isEdge = page === 1 || page === total;
    if (isEdge || Math.abs(page - current) <= siblings) {
      range.push(page);
    } else if (range.at(-1) !== 'gap') {
      range.push('gap');
    }
  }

  return range;
}

export function getCategorySummaries(categories, products) {
  const summaries = new Map(
    categories.map((category) => [category.slug, { ...category, count: 0, image: null }]),
  );

  for (const product of products) {
    const summary = summaries.get(product.category);
    if (summary) {
      summary.count += 1;
      summary.image ??= product.thumbnail;
    }
  }

  return [...summaries.values()];
}

function parseNumber(value, max = Number.POSITIVE_INFINITY) {
  if (value === null || value.trim() === '') return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= max ? number : null;
}

export function parseFilters(searchParams) {
  const sort = searchParams.get('sort');
  const page = Number(searchParams.get('page'));

  return {
    query: searchParams.get('q')?.trim() ?? '',
    category: searchParams.get('category') ?? '',
    minPrice: parseNumber(searchParams.get('minPrice')),
    maxPrice: parseNumber(searchParams.get('maxPrice')),
    minRating: parseNumber(searchParams.get('rating'), 5),
    sort: SORT_VALUES.has(sort) ? sort : DEFAULT_FILTERS.sort,
    page: Number.isInteger(page) && page > 0 ? page : DEFAULT_FILTERS.page,
  };
}

export function toSearchParams(filters) {
  const params = new URLSearchParams();

  if (filters.query) params.set('q', filters.query);
  if (filters.category) params.set('category', filters.category);
  if (filters.minPrice !== null) params.set('minPrice', filters.minPrice);
  if (filters.maxPrice !== null) params.set('maxPrice', filters.maxPrice);
  if (filters.minRating !== null) params.set('rating', filters.minRating);
  if (filters.sort !== DEFAULT_FILTERS.sort) params.set('sort', filters.sort);
  if (filters.page > 1) params.set('page', filters.page);

  return params;
}

export function countActiveFilters({ category, minPrice, maxPrice, minRating }) {
  return [Boolean(category), minPrice !== null || maxPrice !== null, minRating !== null].filter(
    Boolean,
  ).length;
}
