import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import AppProviders from './context/AppProviders';
import { mockApi } from './test/mockApi';

function renderApp(route) {
  render(
    <MemoryRouter initialEntries={[route]}>
      <AppProviders>
        <App />
      </AppProviders>
    </MemoryRouter>,
  );
}

describe('App routes', () => {
  beforeEach(() => {
    mockApi();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });

  it.each([
    ['/', /everyday essentials/i],
    ['/shop?category=laptops', 'Laptops'],
    ['/products/1', 'Wireless Headphones'],
    ['/cart', 'Shopping cart'],
    ['/checkout', 'Checkout'],
    ['/wishlist', 'Your wishlist'],
    ['/orders', 'Your orders'],
    ['/orders/UNKNOWN', 'Order details'],
    ['/no-such-page', 'Page not found'],
  ])('renders %s', async (route, heading) => {
    renderApp(route);

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Search products' })).toBeInTheDocument();
  });

  it('shows a not found state for products the API does not know', async () => {
    renderApp('/products/999');

    expect(await screen.findByRole('heading', { name: 'Product not found' })).toBeInTheDocument();
  });
});
