import { FiCheckCircle, FiTruck } from 'react-icons/fi';
import { FREE_SHIPPING_THRESHOLD } from '../../constants';
import { formatPrice } from '../../utils/format';
import './ShippingProgress.css';

export default function ShippingProgress({ subtotal }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const isUnlocked = remaining === 0;

  return (
    <div className={`shipping-progress${isUnlocked ? ' shipping-progress--unlocked' : ''}`}>
      <p className="shipping-progress__message">
        {isUnlocked ? <FiCheckCircle aria-hidden="true" /> : <FiTruck aria-hidden="true" />}
        {isUnlocked ? (
          <span>
            You&apos;ve unlocked <strong>free standard shipping</strong>
          </span>
        ) : (
          <span>
            Add <strong>{formatPrice(remaining)}</strong> more to get free standard shipping
          </span>
        )}
      </p>
      <div
        className="shipping-progress__track"
        role="progressbar"
        aria-label="Progress towards free shipping"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <span className="shipping-progress__bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
