import './ProductGrid.css';
import './ProductGridSkeleton.css';

export default function ProductGridSkeleton({ count = 8, variant = 'default' }) {
  return (
    <div className={`product-grid product-grid--${variant}`} aria-busy="true">
      <span className="visually-hidden" role="status">
        Loading products
      </span>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="product-skeleton" aria-hidden="true">
          <span className="skeleton product-skeleton__image" />
          <div className="product-skeleton__body">
            <span className="skeleton product-skeleton__line product-skeleton__line--short" />
            <span className="skeleton product-skeleton__line" />
            <span className="skeleton product-skeleton__line product-skeleton__line--medium" />
            <span className="skeleton product-skeleton__button" />
          </div>
        </div>
      ))}
    </div>
  );
}
