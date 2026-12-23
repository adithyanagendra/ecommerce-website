import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({ products, variant = 'default' }) {
  return (
    <ul className={`product-grid product-grid--${variant}`}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
