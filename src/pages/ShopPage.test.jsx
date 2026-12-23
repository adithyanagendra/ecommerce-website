import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockApi } from '../test/mockApi';
import { renderWithRoutes } from '../test/renderWithRoutes';
import ShopPage from './ShopPage';

function renderShop(route) {
  renderWithRoutes(<Route path="/shop" element={<ShopPage />} />, { route });
}

function getProductTitles() {
  return screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
}

describe('ShopPage', () => {
  beforeEach(() => {
    mockApi();
  });

  it('applies the search query and sort order from the URL', async () => {
    renderShop('/shop?q=lap&sort=price-desc');

    expect(await screen.findByText('Showing 1-2 of 2 products')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Results for "lap"');
    expect(getProductTitles()).toEqual(['Gaming Laptop', 'Laptop Stand']);
    expect(screen.getByRole('combobox', { name: 'Sort by' })).toHaveValue('price-desc');
  });

  it('filters by category from the filter panel', async () => {
    const user = userEvent.setup();
    renderShop('/shop');

    expect(await screen.findByText('Showing 1-4 of 4 products')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /mobile accessories/i }));

    expect(screen.getByText('Showing 1-2 of 2 products')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Mobile Accessories');
    expect(getProductTitles()).toEqual(['Wireless Headphones', 'Laptop Stand']);
  });

  it('shows an empty state that resets every filter', async () => {
    const user = userEvent.setup();
    renderShop('/shop?q=zzz&rating=4.5');

    expect(
      await screen.findByRole('heading', { name: 'No products match your filters' }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reset all filters' }));

    expect(await screen.findByText('Showing 1-4 of 4 products')).toBeInTheDocument();
  });
});
