import { formatPrice } from '../../utils/format';
import { getFinalPrice, hasDiscount } from '../../utils/pricing';
import './Price.css';

export default function Price({ price, discountPercentage = 0, size = 'md' }) {
  const isDiscounted = hasDiscount({ discountPercentage });

  return (
    <p className={`price price--${size}`}>
      <span className="price__current">
        {isDiscounted && <span className="visually-hidden">Sale price </span>}
        {formatPrice(getFinalPrice({ price, discountPercentage }))}
      </span>
      {isDiscounted && (
        <>
          <s className="price__original">
            <span className="visually-hidden">Original price </span>
            {formatPrice(price)}
          </s>
          <span className="price__off">{Math.round(discountPercentage)}% off</span>
        </>
      )}
    </p>
  );
}
