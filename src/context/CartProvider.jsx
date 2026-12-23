import { useMemo } from 'react';
import { STORAGE_KEYS } from '../constants';
import { useLocalStorageReducer } from '../hooks/useLocalStorage';
import { cartActions, cartReducer } from '../reducers/cartReducer';
import { CartContext } from './CartContext';

export default function CartProvider({ children }) {
  const [items, dispatch] = useLocalStorageReducer(STORAGE_KEYS.cart, cartReducer);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      getQuantity: (id) => items.find((item) => item.id === id)?.quantity ?? 0,
      addItem: (product, quantity) => dispatch(cartActions.add(product, quantity)),
      updateQuantity: (id, quantity) => dispatch(cartActions.updateQuantity(id, quantity)),
      removeItem: (id) => dispatch(cartActions.remove(id)),
      clearCart: () => dispatch(cartActions.clear()),
    }),
    [items, dispatch],
  );

  return <CartContext value={value}>{children}</CartContext>;
}
