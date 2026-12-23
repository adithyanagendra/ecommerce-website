import { describe, expect, it } from 'vitest';
import { calculateTotals, getFinalPrice, getShippingFee, hasDiscount } from './pricing';

describe('getFinalPrice', () => {
  it('applies the discount and rounds to cents', () => {
    expect(getFinalPrice({ price: 100, discountPercentage: 10 })).toBe(90);
    expect(getFinalPrice({ price: 9.99, discountPercentage: 10.48 })).toBe(8.94);
  });

  it('returns the list price when there is no discount', () => {
    expect(getFinalPrice({ price: 25 })).toBe(25);
  });
});

describe('hasDiscount', () => {
  it('ignores discounts that round down to zero percent', () => {
    expect(hasDiscount({ discountPercentage: 0.4 })).toBe(false);
    expect(hasDiscount({ discountPercentage: 12.5 })).toBe(true);
  });
});

describe('getShippingFee', () => {
  it('makes standard delivery free above the threshold', () => {
    expect(getShippingFee(99.99, 'standard')).toBe(9.99);
    expect(getShippingFee(100, 'standard')).toBe(0);
  });

  it('always charges for express delivery', () => {
    expect(getShippingFee(250, 'express')).toBe(19.99);
  });

  it('charges nothing for an empty cart', () => {
    expect(getShippingFee(0, 'express')).toBe(0);
  });
});

describe('calculateTotals', () => {
  it('adds shipping and tax below the free shipping threshold', () => {
    const totals = calculateTotals([{ price: 40, discountPercentage: 25, quantity: 2 }]);

    expect(totals).toEqual({
      itemCount: 2,
      subtotal: 60,
      savings: 20,
      shipping: 9.99,
      tax: 4.8,
      total: 74.79,
    });
  });

  it('drops standard shipping once the subtotal reaches the threshold', () => {
    const totals = calculateTotals([
      { price: 100, discountPercentage: 10, quantity: 1 },
      { price: 20, discountPercentage: 0, quantity: 2 },
    ]);

    expect(totals).toMatchObject({ itemCount: 3, subtotal: 130, shipping: 0, tax: 10.4, total: 140.4 });
  });

  it('uses the selected delivery option', () => {
    const totals = calculateTotals([{ price: 150, discountPercentage: 0, quantity: 1 }], 'express');
    expect(totals).toMatchObject({ shipping: 19.99, total: 181.99 });
  });

  it('returns zeros for an empty cart', () => {
    expect(calculateTotals([])).toEqual({
      itemCount: 0,
      subtotal: 0,
      savings: 0,
      shipping: 0,
      tax: 0,
      total: 0,
    });
  });
});
