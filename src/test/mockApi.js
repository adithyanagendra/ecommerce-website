import { vi } from 'vitest';
import { categories, products } from './fixtures';

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

function handleRequest(input) {
  const { pathname } = new URL(input);

  if (pathname === '/products') {
    return jsonResponse({ products, total: products.length, skip: 0, limit: products.length });
  }
  if (pathname === '/products/categories') {
    return jsonResponse(categories);
  }

  const id = Number(pathname.split('/').at(-1));
  const product = products.find((item) => item.id === id);
  return product
    ? jsonResponse(product)
    : jsonResponse({ message: `Product with id '${id}' not found` }, 404);
}

export function mockApi() {
  const fetchMock = vi.fn(async (input) => handleRequest(input));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
