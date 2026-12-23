import { useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export function useAddToCart() {
  const { getQuantity, addItem } = useCart();
  const { showToast } = useToast();

  return useCallback(
    (product, quantity = 1) => {
      if (product.stock <= 0) {
        showToast(`${product.title} is out of stock`, 'error');
        return;
      }

      const available = product.stock - getQuantity(product.id);
      if (available <= 0) {
        showToast(`All available units of ${product.title} are already in your cart`, 'info');
        return;
      }

      const added = Math.min(quantity, available);
      addItem(product, added);
      showToast(
        added < quantity
          ? `Only ${available} more in stock. Added ${added} to your cart`
          : `${product.title} added to your cart`,
      );
    },
    [getQuantity, addItem, showToast],
  );
}
