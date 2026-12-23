import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import ProductGrid from '../components/product/ProductGrid';
import { useWishlist } from '../context/WishlistContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { pluralize } from '../utils/format';

export default function WishlistPage() {
  const { items } = useWishlist();
  useDocumentTitle('Wishlist');

  return (
    <div className="container page">
      <header className="page__header">
        <h1 className="page__title">Your wishlist</h1>
        {items.length > 0 && (
          <p className="page__subtitle">{pluralize(items.length, 'saved product')}</p>
        )}
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={<FiHeart />}
          title="Your wishlist is empty"
          message="Tap the heart on any product to save it here for later."
        >
          <Link to="/shop" className="button button--primary">
            Discover products
          </Link>
        </EmptyState>
      ) : (
        <ProductGrid products={items} />
      )}
    </div>
  );
}
