import { FiHeart, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatCategory, formatPrice } from '../../utils/format';
import { getFinalPrice } from '../../utils/pricing';
import Price from '../common/Price';
import QuantitySelector from '../common/QuantitySelector';
import './CartItem.css';

export default function CartItem({ item, onQuantityChange, onRemove, onMoveToWishlist }) {
  const productUrl = `/products/${item.id}`;
  const lineTotal = getFinalPrice(item) * item.quantity;

  return (
    <li className="cart-item">
      <Link to={productUrl} className="cart-item__media" tabIndex={-1} aria-hidden="true">
        <img src={item.thumbnail} alt="" width="96" height="96" loading="lazy" />
      </Link>

      <div className="cart-item__details">
        <div className="cart-item__header">
          <div>
            <p className="cart-item__category">{formatCategory(item.category)}</p>
            <h3 className="cart-item__title">
              <Link to={productUrl}>{item.title}</Link>
            </h3>
          </div>
          <p className="cart-item__total">{formatPrice(lineTotal)}</p>
        </div>

        <Price price={item.price} discountPercentage={item.discountPercentage} size="sm" />
        {item.quantity >= item.stock && (
          <p className="cart-item__note">Maximum available quantity ({item.stock}) reached</p>
        )}

        <div className="cart-item__actions">
          <QuantitySelector
            value={item.quantity}
            max={item.stock}
            onChange={(quantity) => onQuantityChange(item.id, quantity)}
            label={`Quantity for ${item.title}`}
          />
          <button
            type="button"
            className="link-button link-button--muted"
            onClick={() => onMoveToWishlist(item)}
            aria-label={`Move ${item.title} to wishlist`}
          >
            <FiHeart aria-hidden="true" />
            Move to wishlist
          </button>
          <button
            type="button"
            className="link-button link-button--danger"
            onClick={() => onRemove(item)}
            aria-label={`Remove ${item.title} from cart`}
          >
            <FiTrash2 aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
