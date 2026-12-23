import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockApi } from '../../test/mockApi';
import { renderWithRoutes } from '../../test/renderWithRoutes';
import SearchBar from './SearchBar';

function renderSearchBar() {
  renderWithRoutes(<Route path="/" element={<SearchBar />} />);
  return screen.getByRole('combobox', { name: 'Search products' });
}

describe('SearchBar', () => {
  beforeEach(() => {
    mockApi();
  });

  it('shows debounced suggestions for the typed query', async () => {
    const user = userEvent.setup();
    const input = renderSearchBar();

    await user.type(input, 'lap');

    const options = await screen.findAllByRole('option');
    expect(options).toHaveLength(2);
    expect(options[0]).toHaveTextContent('Laptop Stand');
    expect(options[1]).toHaveTextContent('Gaming Laptop');
    expect(input).toHaveAttribute('aria-expanded', 'true');
  });

  it('lets the user pick a suggestion with the keyboard', async () => {
    const user = userEvent.setup();
    const input = renderSearchBar();

    await user.type(input, 'lap');
    const options = await screen.findAllByRole('option');
    await user.keyboard('{ArrowDown}{ArrowDown}');

    expect(options[1]).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', options[1].id);

    await user.keyboard('{Enter}');
    expect(screen.getByTestId('location')).toHaveTextContent('/products/3');
  });

  it('submits the query to the shop page when no suggestion is highlighted', async () => {
    const user = userEvent.setup();
    const input = renderSearchBar();

    await user.type(input, 'desk lamp{Enter}');

    expect(await screen.findByTestId('location')).toHaveTextContent('/shop?q=desk%20lamp');
  });

  it('reports when nothing matches and closes on Escape', async () => {
    const user = userEvent.setup();
    const input = renderSearchBar();

    await user.type(input, 'zzz');
    expect(await screen.findByText(/no products match/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByText(/no products match/i)).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });
});
