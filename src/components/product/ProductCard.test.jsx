import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { useCart } from '../../context/CartContext';
import CartProvider from '../../context/CartProvider';
import ToastProvider from '../../context/ToastProvider';
import WishlistProvider from '../../context/WishlistProvider';
import { products } from '../../test/fixtures';
import ProductCard from './ProductCard';

const [headphones, , gamingLaptop] = products;

function CartCount() {
  const { count } = useCart();
  return <p data-testid="cart-count">{count}</p>;
}

function renderCard(product) {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>
            <ProductCard product={product} />
            <CartCount />
          </CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('ProductCard', () => {
  it('shows the discounted price, the original price and a link to the product', () => {
    renderCard(headphones);

    expect(screen.getByRole('link', { name: 'Wireless Headphones' })).toHaveAttribute(
      'href',
      '/products/1',
    );
    expect(screen.getByText('$90.00')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    expect(screen.getByText('-10%')).toBeInTheDocument();
  });

  it('adds the product to the cart and confirms with a toast', async () => {
    const user = userEvent.setup();
    renderCard(headphones);
    const addButton = screen.getByRole('button', { name: 'Add Wireless Headphones to cart' });

    await user.click(addButton);
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    expect(await screen.findByText('Wireless Headphones added to your cart')).toBeInTheDocument();

    await user.click(addButton);
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');
    expect(JSON.parse(window.localStorage.getItem('cartora:cart'))).toEqual([
      expect.objectContaining({ id: 1, quantity: 2 }),
    ]);
  });

  it('disables adding to cart when the product is out of stock', () => {
    renderCard(gamingLaptop);

    expect(screen.getByRole('button', { name: 'Gaming Laptop is out of stock' })).toBeDisabled();
    expect(screen.getByText('Sold out')).toBeInTheDocument();
  });

  it('toggles the product in the wishlist', async () => {
    const user = userEvent.setup();
    renderCard(headphones);
    const wishlistButton = screen.getByRole('button', {
      name: 'Save Wireless Headphones to wishlist',
    });

    expect(wishlistButton).toHaveAttribute('aria-pressed', 'false');
    await user.click(wishlistButton);
    expect(wishlistButton).toHaveAttribute('aria-pressed', 'true');
    await user.click(wishlistButton);
    expect(wishlistButton).toHaveAttribute('aria-pressed', 'false');
  });
});
