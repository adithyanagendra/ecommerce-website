import { DELIVERY_OPTIONS, FREE_SHIPPING_THRESHOLD, TAX_RATE } from '../constants';

export function roundCurrency(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function getFinalPrice({ price, discountPercentage = 0 }) {
  return roundCurrency(price * (1 - discountPercentage / 100));
}

export function hasDiscount({ discountPercentage = 0 }) {
  return Math.round(discountPercentage) >= 1;
}

export function getDeliveryOption(id) {
  return DELIVERY_OPTIONS.find((option) => option.id === id) ?? DELIVERY_OPTIONS[0];
}

export function getShippingFee(subtotal, deliveryId) {
  const option = getDeliveryOption(deliveryId);

  if (subtotal <= 0) return 0;
  if (option.id === 'standard' && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return option.fee;
}

export function calculateTotals(items, deliveryId = 'standard') {
  const subtotal = roundCurrency(
    items.reduce((sum, item) => sum + getFinalPrice(item) * item.quantity, 0),
  );
  const listTotal = roundCurrency(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
  const shipping = getShippingFee(subtotal, deliveryId);
  const tax = roundCurrency(subtotal * TAX_RATE);

  return {
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    subtotal,
    savings: roundCurrency(listTotal - subtotal),
    shipping,
    tax,
    total: roundCurrency(subtotal + shipping + tax),
  };
}
