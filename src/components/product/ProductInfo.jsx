import { useState } from 'react';
import {
  FiCheck,
  FiRotateCcw,
  FiShield,
  FiShoppingCart,
  FiTruck,
  FiZap,
} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useCatalog } from '../../context/CatalogContext';
import { useAddToCart } from '../../hooks/useAddToCart';
import { pluralize } from '../../utils/format';
import { getStockStatus } from '../../utils/product';
import Price from '../common/Price';
import QuantitySelector from '../common/QuantitySelector';
import Rating from '../common/Rating';
import WishlistButton from './WishlistButton';
import './ProductInfo.css';

export default function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1);
  const addToCart = useAddToCart();
  const { getQuantity } = useCart();
  const { getCategoryName } = useCatalog();
  const navigate = useNavigate();

  const stockStatus = getStockStatus(product);
  const isOutOfStock = product.stock <= 0;
  const quantityInCart = getQuantity(product.id);
  const reviewCount = product.reviews?.length ?? 0;

  const policies = [
    { label: 'Warranty', value: product.warrantyInformation, icon: <FiShield aria-hidden="true" /> },
    { label: 'Shipping', value: product.shippingInformation, icon: <FiTruck aria-hidden="true" /> },
    { label: 'Returns', value: product.returnPolicy, icon: <FiRotateCcw aria-hidden="true" /> },
  ].filter((policy) => policy.value);

  function handleBuyNow() {
    addToCart(product, quantity);
    navigate('/checkout');
  }

  return (
    <div className="product-info">
      {product.brand && <p className="product-info__brand">{product.brand}</p>}
      <h1 className="product-info__title">{product.title}</h1>

      <div className="product-info__rating">
        <Rating value={product.rating} size="md" />
        <a href="#reviews" className="product-info__reviews-link">
          {pluralize(reviewCount, 'review')}
        </a>
      </div>

      <Price price={product.price} discountPercentage={product.discountPercentage} size="lg" />
      <span className={`badge badge--${stockStatus.tone}`}>{stockStatus.label}</span>

      <p className="product-info__description">{product.description}</p>

      <div className="product-info__purchase">
        {!isOutOfStock && (
          <QuantitySelector
            value={quantity}
            max={product.stock}
            onChange={setQuantity}
            label="Select quantity"
          />
        )}
        <button
          type="button"
          className="button button--primary button--lg"
          onClick={() => addToCart(product, quantity)}
          disabled={isOutOfStock}
        >
          <FiShoppingCart aria-hidden="true" />
          Add to cart
        </button>
        <button
          type="button"
          className="button button--accent button--lg"
          onClick={handleBuyNow}
          disabled={isOutOfStock}
        >
          <FiZap aria-hidden="true" />
          Buy now
        </button>
      </div>

      <div className="product-info__secondary">
        <WishlistButton product={product} variant="button" />
        {quantityInCart > 0 && (
          <p className="product-info__in-cart">
            <FiCheck aria-hidden="true" />
            {quantityInCart} in your cart.
            <Link to="/cart" className="link-button">
              View cart
            </Link>
          </p>
        )}
      </div>

      {policies.length > 0 && (
        <ul className="product-info__policies">
          {policies.map((policy) => (
            <li key={policy.label} className="product-info__policy">
              <span className="product-info__policy-icon">{policy.icon}</span>
              <span>
                <span className="product-info__policy-label">{policy.label}</span>
                <span className="product-info__policy-value">{policy.value}</span>
              </span>
            </li>
          ))}
        </ul>
      )}

      <dl className="product-info__specs">
        <div>
          <dt>Category</dt>
          <dd>
            <Link to={`/shop?category=${product.category}`} className="link-button">
              {getCategoryName(product.category)}
            </Link>
          </dd>
        </div>
        {product.sku && (
          <div>
            <dt>SKU</dt>
            <dd>{product.sku}</dd>
          </div>
        )}
        {product.tags?.length > 0 && (
          <div>
            <dt>Tags</dt>
            <dd>{product.tags.join(', ')}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
