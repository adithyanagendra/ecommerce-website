import './ProductDetailsSkeleton.css';

export default function ProductDetailsSkeleton() {
  return (
    <div className="details-skeleton" aria-busy="true">
      <span className="visually-hidden" role="status">
        Loading product
      </span>
      <span className="skeleton details-skeleton__image" aria-hidden="true" />
      <div className="details-skeleton__info" aria-hidden="true">
        <span className="skeleton details-skeleton__line details-skeleton__line--short" />
        <span className="skeleton details-skeleton__title" />
        <span className="skeleton details-skeleton__line details-skeleton__line--medium" />
        <span className="skeleton details-skeleton__price" />
        <span className="skeleton details-skeleton__line" />
        <span className="skeleton details-skeleton__line" />
        <span className="skeleton details-skeleton__line details-skeleton__line--medium" />
        <span className="skeleton details-skeleton__button" />
      </div>
    </div>
  );
}
