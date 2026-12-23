import { describe, expect, it } from 'vitest';
import { categories, products } from '../test/fixtures';
import { mockApi } from '../test/mockApi';
import { ApiError, fetchCatalog, fetchCategories, fetchProduct } from './products';

describe('products api', () => {
  it('loads the whole catalogue in one request with only the listed fields', async () => {
    const fetchMock = mockApi();

    await expect(fetchCatalog()).resolves.toEqual(products);

    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.origin).toBe('https://dummyjson.com');
    expect(url.pathname).toBe('/products');
    expect(url.searchParams.get('limit')).toBe('0');
    expect(url.searchParams.get('select').split(',')).toEqual(
      expect.arrayContaining(['title', 'price', 'discountPercentage', 'thumbnail']),
    );
  });

  it('loads the category list', async () => {
    mockApi();
    await expect(fetchCategories()).resolves.toEqual(categories);
  });

  it('loads a single product by id', async () => {
    mockApi();
    await expect(fetchProduct(2)).resolves.toMatchObject({ id: 2, title: 'Laptop Stand' });
  });

  it('rejects with an ApiError carrying the status code', async () => {
    mockApi();
    const request = fetchProduct(999);

    await expect(request).rejects.toBeInstanceOf(ApiError);
    await expect(request).rejects.toMatchObject({ status: 404 });
  });
});
