import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format';
import { getFinalPrice } from '../../utils/pricing';
import './OrderItemList.css';

export default function OrderItemList({ items }) {
  return (
    <ul className="order-items">
      {items.map((item) => {
        const unitPrice = getFinalPrice(item);
        return (
          <li key={item.id} className="order-item">
            <span className="order-item__media">
              <img src={item.thumbnail} alt="" width="56" height="56" loading="lazy" />
            </span>
            <span className="order-item__info">
              <Link to={`/products/${item.id}`} className="order-item__title">
                {item.title}
              </Link>
              <span className="order-item__meta">
                Qty {item.quantity} &times; {formatPrice(unitPrice)}
              </span>
            </span>
            <span className="order-item__price">{formatPrice(unitPrice * item.quantity)}</span>
          </li>
        );
      })}
    </ul>
  );
}
