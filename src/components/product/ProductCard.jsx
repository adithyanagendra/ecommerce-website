import { FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useAddToCart } from '../../hooks/useAddToCart';
import { formatCategory } from '../../utils/format';
import { hasDiscount } from '../../utils/pricing';
import Price from '../common/Price';
import Rating from '../common/Rating';
import WishlistButton from './WishlistButton';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const addToCart = useAddToCart();
  const isOutOfStock = product.stock <= 0;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img
          className="product-card__image"
          src={product.thumbnail}
          alt={product.title}
          width="300"
          height="300"
          loading="lazy"
          decoding="async"
        />
        {isOutOfStock && (
          <span className="product-card__badge product-card__badge--muted">Sold out</span>
        )}
        {!isOutOfStock && hasDiscount(product) && (
          <span className="product-card__badge">-{Math.round(product.discountPercentage)}%</span>
        )}
        <WishlistButton product={product} className="product-card__wishlist" />
      </div>

      <div className="product-card__body">
        <p className="product-card__category">{formatCategory(product.category)}</p>
        <h3 className="product-card__title">
          <Link to={`/products/${product.id}`} className="product-card__link">
            {product.title}
          </Link>
        </h3>
        <Rating value={product.rating} size="xs" />
        <Price price={product.price} discountPercentage={product.discountPercentage} size="sm" />
        <button
          type="button"
          className="button button--secondary button--sm product-card__add"
          onClick={() => addToCart(product)}
          disabled={isOutOfStock}
          aria-label={isOutOfStock ? `${product.title} is out of stock` : `Add ${product.title} to cart`}
        >
          <FiShoppingCart aria-hidden="true" />
          {isOutOfStock ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
