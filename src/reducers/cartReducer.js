import { toProductSummary } from '../utils/product';

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export const cartActions = {
  add: (product, quantity = 1) => ({ type: 'cart/add', product, quantity }),
  updateQuantity: (id, quantity) => ({ type: 'cart/updateQuantity', id, quantity }),
  remove: (id) => ({ type: 'cart/remove', id }),
  clear: () => ({ type: 'cart/clear' }),
};

function addItem(items, product, quantity) {
  if (product.stock <= 0 || quantity <= 0) return items;

  const existing = items.find((item) => item.id === product.id);
  if (!existing) {
    return [...items, { ...toProductSummary(product), quantity: Math.min(quantity, product.stock) }];
  }

  const nextQuantity = Math.min(existing.quantity + quantity, product.stock);
  if (nextQuantity === existing.quantity) return items;

  return items.map((item) =>
    item.id === product.id ? { ...item, stock: product.stock, quantity: nextQuantity } : item,
  );
}

function updateQuantity(items, id, quantity) {
  return items.map((item) =>
    item.id === id ? { ...item, quantity: clamp(quantity, 1, item.stock) } : item,
  );
}

export function cartReducer(items, action) {
  switch (action.type) {
    case 'cart/add':
      return addItem(items, action.product, action.quantity);
    case 'cart/updateQuantity':
      return updateQuantity(items, action.id, action.quantity);
    case 'cart/remove':
      return items.filter((item) => item.id !== action.id);
    case 'cart/clear':
      return [];
    default:
      return items;
  }
}
