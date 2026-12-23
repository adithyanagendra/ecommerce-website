import { Link } from 'react-router-dom';
import { formatDate, formatPrice, pluralize } from '../../utils/format';
import { getEstimatedDelivery } from '../../utils/order';
import './OrderCard.css';

const PREVIEW_COUNT = 4;

export default function OrderCard({ order }) {
  const hiddenCount = order.items.length - PREVIEW_COUNT;

  return (
    <article className="order-card">
      <dl className="order-card__meta">
        <div>
          <dt>Order</dt>
          <dd className="order-card__id">{order.id}</dd>
        </div>
        <div>
          <dt>Placed on</dt>
          <dd>{formatDate(order.createdAt)}</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>{formatPrice(order.totals.total)}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <span className="badge badge--success">{order.status}</span>
          </dd>
        </div>
      </dl>

      <div className="order-card__body">
        <ul className="order-card__thumbs" aria-label="Items in this order">
          {order.items.slice(0, PREVIEW_COUNT).map((item) => (
            <li key={item.id} className="order-card__thumb">
              <img src={item.thumbnail} alt={item.title} width="56" height="56" loading="lazy" />
            </li>
          ))}
          {hiddenCount > 0 && (
            <li className="order-card__thumb order-card__thumb--more">+{hiddenCount}</li>
          )}
        </ul>
        <p className="order-card__summary">
          {pluralize(order.totals.itemCount, 'item')}. Estimated delivery{' '}
          {formatDate(getEstimatedDelivery(order))}
        </p>
        <Link to={`/orders/${order.id}`} className="button button--secondary button--sm">
          View details
        </Link>
      </div>
    </article>
  );
}
