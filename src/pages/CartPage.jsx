import { FiArrowRight, FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import PriceBreakdown from '../components/cart/PriceBreakdown';
import ShippingProgress from '../components/cart/ShippingProgress';
import SummaryCard from '../components/cart/SummaryCard';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { pluralize } from '../utils/format';
import { calculateTotals } from '../utils/pricing';
import './CartPage.css';

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCart();
  const { addItem: addToWishlist } = useWishlist();
  const { showToast } = useToast();
  const totals = calculateTotals(items);

  useDocumentTitle('Cart');

  function handleRemove(item) {
    removeItem(item.id);
    showToast(`${item.title} removed from your cart`, 'info');
  }

  function handleMoveToWishlist(item) {
    addToWishlist(item);
    removeItem(item.id);
    showToast(`${item.title} moved to your wishlist`);
  }

  return (
    <div className="container page">
      <header className="page__header">
        <h1 className="page__title">Shopping cart</h1>
        {items.length > 0 && (
          <p className="page__subtitle">{pluralize(totals.itemCount, 'item')} in your cart</p>
        )}
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={<FiShoppingCart />}
          title="Your cart is empty"
          message="Browse the store and add the products you love to your cart."
        >
          <Link to="/shop" className="button button--primary">
            Start shopping
          </Link>
          <Link to="/wishlist" className="button button--secondary">
            View wishlist
          </Link>
        </EmptyState>
      ) : (
        <div className="cart-page__layout">
          <section aria-labelledby="cart-items-heading">
            <h2 id="cart-items-heading" className="visually-hidden">
              Items in your cart
            </h2>
            <ul className="card cart-page__items">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantityChange={updateQuantity}
                  onRemove={handleRemove}
                  onMoveToWishlist={handleMoveToWishlist}
                />
              ))}
            </ul>
          </section>

          <SummaryCard title="Order summary">
            <ShippingProgress subtotal={totals.subtotal} />
            <PriceBreakdown totals={totals} />
            <Link to="/checkout" className="button button--primary button--lg button--block">
              Proceed to checkout
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/shop" className="link-button cart-page__continue">
              Continue shopping
            </Link>
          </SummaryCard>
        </div>
      )}
    </div>
  );
}
