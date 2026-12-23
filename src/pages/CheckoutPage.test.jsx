import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { STORAGE_KEYS } from '../constants';
import { products } from '../test/fixtures';
import { mockApi } from '../test/mockApi';
import { renderWithRoutes } from '../test/renderWithRoutes';
import { toProductSummary } from '../utils/product';
import CheckoutPage from './CheckoutPage';
import OrderDetailsPage from './OrderDetailsPage';

const shippingDetails = {
  'Full name': 'Test Customer',
  Email: 'customer@example.com',
  'Phone number': '+1 555 010 0199',
  'Street address': '221 Market Street',
  City: 'Springfield',
  'State / Region': 'Oregon',
  'Postal code': '97403',
  Country: 'United States',
};

function renderCheckout() {
  renderWithRoutes(
    <>
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
    </>,
    { route: '/checkout' },
  );
}

function readStorage(key) {
  return JSON.parse(window.localStorage.getItem(key));
}

describe('CheckoutPage', () => {
  beforeEach(() => {
    mockApi();
    window.localStorage.setItem(
      STORAGE_KEYS.cart,
      JSON.stringify([{ ...toProductSummary(products[0]), quantity: 2 }]),
    );
  });

  it('shows inline errors and focuses the first invalid field', async () => {
    const user = userEvent.setup();
    renderCheckout();

    await user.click(screen.getByRole('button', { name: /place order/i }));

    const nameInput = screen.getByLabelText('Full name');
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveFocus();
    expect(screen.getByText('Enter your full name')).toBeInTheDocument();
    expect(screen.getByText('Enter your email address')).toBeInTheDocument();
    expect(readStorage(STORAGE_KEYS.orders)).toEqual([]);
  });

  it('places a simulated order, clears the cart and shows the confirmation', async () => {
    const user = userEvent.setup();
    renderCheckout();

    for (const [label, value] of Object.entries(shippingDetails)) {
      await user.type(screen.getByLabelText(label), value);
    }
    await user.click(screen.getByRole('radio', { name: /upi/i }));
    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(
      await screen.findByRole('heading', { name: 'Thank you for your order!' }),
    ).toBeInTheDocument();
    expect(screen.getByText('UPI (simulated)')).toBeInTheDocument();

    const [order] = readStorage(STORAGE_KEYS.orders);
    expect(screen.getByText(order.id)).toBeInTheDocument();
    expect(order).toMatchObject({ paymentId: 'upi', deliveryId: 'standard' });
    expect(order.totals.total).toBe(194.4);
    expect(readStorage(STORAGE_KEYS.cart)).toEqual([]);
  });
});
