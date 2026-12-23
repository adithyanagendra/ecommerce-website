import { FiHeart } from 'react-icons/fi';
import { useToast } from '../../context/ToastContext';
import { useWishlist } from '../../context/WishlistContext';
import './WishlistButton.css';

export default function WishlistButton({ product, variant = 'icon', className }) {
  const { isSaved, addItem, removeItem } = useWishlist();
  const { showToast } = useToast();
  const saved = isSaved(product.id);
  const showLabel = variant === 'button';

  const classes = [
    'wishlist-button',
    `wishlist-button--${variant}`,
    showLabel && 'button button--secondary',
    saved && 'wishlist-button--saved',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  function handleClick() {
    if (saved) {
      removeItem(product.id);
      showToast(`${product.title} removed from your wishlist`, 'info');
    } else {
      addItem(product);
      showToast(`${product.title} saved to your wishlist`);
    }
  }

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={saved}
      aria-label={showLabel ? undefined : `Save ${product.title} to wishlist`}
      onClick={handleClick}
    >
      <FiHeart aria-hidden="true" />
      {showLabel && (saved ? 'Saved to wishlist' : 'Save to wishlist')}
    </button>
  );
}
