export function toProductSummary({
  id,
  title,
  price,
  discountPercentage,
  rating,
  stock,
  brand,
  category,
  thumbnail,
  availabilityStatus,
}) {
  return {
    id,
    title,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    category,
    thumbnail,
    availabilityStatus,
  };
}

export function getStockStatus({ stock, availabilityStatus }) {
  if (stock <= 0) return { label: 'Out of stock', tone: 'danger' };
  if (availabilityStatus === 'Low Stock' || stock <= 5) {
    return { label: `Only ${stock} left`, tone: 'warning' };
  }
  return { label: 'In stock', tone: 'success' };
}
