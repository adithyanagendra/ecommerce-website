import { PAYMENT_METHODS } from '../constants';
import { calculateTotals, getDeliveryOption } from './pricing';

function createOrderId() {
  const timePart = Date.now().toString(36);
  const randomPart = Math.floor(Math.random() * 36 ** 4)
    .toString(36)
    .padStart(4, '0');
  return `CT-${timePart}-${randomPart}`.toUpperCase();
}

export function createOrder({ items, shipping, deliveryId, paymentId }) {
  return {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
    items,
    shipping,
    deliveryId,
    paymentId,
    totals: calculateTotals(items, deliveryId),
  };
}

export function getEstimatedDelivery({ createdAt, deliveryId }) {
  const date = new Date(createdAt);
  date.setDate(date.getDate() + getDeliveryOption(deliveryId).days);
  return date;
}

export function getPaymentMethod(id) {
  return PAYMENT_METHODS.find((method) => method.id === id) ?? PAYMENT_METHODS[0];
}
