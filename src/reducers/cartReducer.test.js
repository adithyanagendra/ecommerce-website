import { describe, expect, it } from 'vitest';
import { products } from '../test/fixtures';
import { cartActions, cartReducer } from './cartReducer';

const [headphones, laptopStand, gamingLaptop] = products;

describe('cartReducer', () => {
  it('adds a new product as a summary with the requested quantity', () => {
    const state = cartReducer([], cartActions.add({ ...headphones, description: 'Long text' }, 2));

    expect(state).toHaveLength(1);
    expect(state[0]).toMatchObject({ id: 1, title: 'Wireless Headphones', quantity: 2 });
    expect(state[0]).not.toHaveProperty('description');
  });

  it('increases the quantity when the product is already in the cart', () => {
    const initial = cartReducer([], cartActions.add(headphones));
    const state = cartReducer(initial, cartActions.add(headphones, 3));

    expect(state).toHaveLength(1);
    expect(state[0].quantity).toBe(4);
  });

  it('never exceeds the available stock', () => {
    const initial = cartReducer([], cartActions.add(laptopStand, 5));
    expect(initial[0].quantity).toBe(3);

    const state = cartReducer(initial, cartActions.add(laptopStand));
    expect(state).toBe(initial);
  });

  it('ignores products that are out of stock', () => {
    const initial = [];
    expect(cartReducer(initial, cartActions.add(gamingLaptop))).toBe(initial);
  });

  it('keeps updated quantities between one and the stock limit', () => {
    const initial = cartReducer([], cartActions.add(laptopStand));

    expect(cartReducer(initial, cartActions.updateQuantity(2, 10))[0].quantity).toBe(3);
    expect(cartReducer(initial, cartActions.updateQuantity(2, 0))[0].quantity).toBe(1);
    expect(cartReducer(initial, cartActions.updateQuantity(2, 2))[0].quantity).toBe(2);
  });

  it('removes a single item', () => {
    const initial = [headphones, laptopStand].reduce(
      (state, product) => cartReducer(state, cartActions.add(product)),
      [],
    );
    const state = cartReducer(initial, cartActions.remove(1));

    expect(state.map((item) => item.id)).toEqual([2]);
  });

  it('clears the cart', () => {
    const initial = cartReducer([], cartActions.add(headphones));
    expect(cartReducer(initial, cartActions.clear())).toEqual([]);
  });

  it('returns the current state for unknown actions', () => {
    const initial = cartReducer([], cartActions.add(headphones));
    expect(cartReducer(initial, { type: 'cart/unknown' })).toBe(initial);
  });
});
