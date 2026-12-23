import { describe, expect, it } from 'vitest';
import { categories, products } from '../test/fixtures';
import {
  DEFAULT_FILTERS,
  countActiveFilters,
  filterProducts,
  getCategorySummaries,
  getPageRange,
  paginate,
  parseFilters,
  searchProducts,
  sortProducts,
  toSearchParams,
} from './catalog';

const ids = (items) => items.map((item) => item.id);

describe('filterProducts', () => {
  it('returns every product when no filters are set', () => {
    expect(ids(filterProducts(products, DEFAULT_FILTERS))).toEqual([1, 2, 3, 4]);
  });

  it('matches the query against title, brand and category, ignoring case', () => {
    expect(ids(filterProducts(products, { query: 'LAPTOP' }))).toEqual([2, 3]);
    expect(ids(filterProducts(products, { query: 'sonic' }))).toEqual([1]);
    expect(ids(filterProducts(products, { query: 'mobile acc' }))).toEqual([1, 2]);
  });

  it('requires every search term to match', () => {
    expect(ids(filterProducts(products, { query: 'laptop gaming' }))).toEqual([3]);
  });

  it('filters by category slug', () => {
    expect(ids(filterProducts(products, { category: 'mobile-accessories' }))).toEqual([1, 2]);
  });

  it('applies the price range to the discounted price', () => {
    expect(ids(filterProducts(products, { minPrice: 20, maxPrice: 100 }))).toEqual([1, 2]);
  });

  it('filters by minimum rating', () => {
    expect(ids(filterProducts(products, { minRating: 4 }))).toEqual([1, 3]);
  });

  it('combines several filters', () => {
    expect(ids(filterProducts(products, { query: 'laptop', maxPrice: 100 }))).toEqual([2]);
  });
});

describe('sortProducts', () => {
  it.each([
    ['featured', [1, 2, 3, 4]],
    ['price-asc', [4, 2, 1, 3]],
    ['price-desc', [3, 1, 2, 4]],
    ['rating', [1, 3, 2, 4]],
    ['discount', [2, 1, 3, 4]],
  ])('sorts by %s', (sort, expected) => {
    expect(ids(sortProducts(products, sort))).toEqual(expected);
  });

  it('does not mutate the original list', () => {
    const original = [...products];
    sortProducts(products, 'price-desc');
    expect(products).toEqual(original);
  });
});

describe('searchProducts', () => {
  it('ranks titles that start with the query first', () => {
    expect(ids(searchProducts(products, 'lap'))).toEqual([2, 3]);
  });

  it('respects the result limit', () => {
    expect(ids(searchProducts(products, 'lap', 1))).toEqual([2]);
  });

  it('returns nothing for an empty query', () => {
    expect(searchProducts(products, '   ')).toEqual([]);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 30 }, (_, index) => index + 1);

  it('returns the requested page with its range', () => {
    const result = paginate(items, 2, 12);

    expect(result.items).toEqual(items.slice(12, 24));
    expect(result).toMatchObject({ page: 2, totalPages: 3, start: 12, end: 24 });
  });

  it('clamps pages that are out of range', () => {
    expect(paginate(items, 9, 12)).toMatchObject({ page: 3, start: 24, end: 30 });
    expect(paginate([], 4, 12)).toMatchObject({ items: [], page: 1, totalPages: 1 });
  });
});

describe('getPageRange', () => {
  it('shows every page when there are only a few', () => {
    expect(getPageRange(2, 3)).toEqual([1, 2, 3]);
  });

  it('collapses distant pages into gaps', () => {
    expect(getPageRange(5, 10)).toEqual([1, 'gap', 4, 5, 6, 'gap', 10]);
    expect(getPageRange(1, 10)).toEqual([1, 2, 'gap', 10]);
  });
});

describe('getCategorySummaries', () => {
  it('counts products and picks a preview image for each category', () => {
    expect(getCategorySummaries(categories, products)).toEqual([
      expect.objectContaining({ slug: 'beauty', count: 1, image: products[3].thumbnail }),
      expect.objectContaining({ slug: 'laptops', count: 1, image: products[2].thumbnail }),
      expect.objectContaining({ slug: 'mobile-accessories', count: 2, image: products[0].thumbnail }),
    ]);
  });
});

describe('URL filters', () => {
  it('parses valid search params', () => {
    const params = new URLSearchParams(
      'q=%20phone%20&category=laptops&minPrice=10&maxPrice=250&rating=4&sort=price-asc&page=2',
    );

    expect(parseFilters(params)).toEqual({
      query: 'phone',
      category: 'laptops',
      minPrice: 10,
      maxPrice: 250,
      minRating: 4,
      sort: 'price-asc',
      page: 2,
    });
  });

  it('falls back to defaults for invalid values', () => {
    const params = new URLSearchParams('minPrice=-5&maxPrice=abc&rating=7&sort=random&page=0');
    expect(parseFilters(params)).toEqual(DEFAULT_FILTERS);
  });

  it('serialises only the filters that differ from the defaults', () => {
    expect(toSearchParams(DEFAULT_FILTERS).toString()).toBe('');

    const params = toSearchParams({ ...DEFAULT_FILTERS, query: 'desk lamp', minRating: 4, page: 3 });
    expect(params.toString()).toBe('q=desk+lamp&rating=4&page=3');
  });

  it('counts active filters, treating a price range as one filter', () => {
    expect(countActiveFilters(DEFAULT_FILTERS)).toBe(0);
    expect(countActiveFilters({ ...DEFAULT_FILTERS, category: 'beauty', minPrice: 5, maxPrice: 50 })).toBe(2);
  });
});
