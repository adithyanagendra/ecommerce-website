import { FiPackage } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import OrderCard from '../components/order/OrderCard';
import { useOrders } from '../context/OrdersContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { pluralize } from '../utils/format';
import './OrdersPage.css';

export default function OrdersPage() {
  const { orders } = useOrders();
  useDocumentTitle('Your orders');

  return (
    <div className="container page">
      <header className="page__header">
        <h1 className="page__title">Your orders</h1>
        {orders.length > 0 && (
          <p className="page__subtitle">{pluralize(orders.length, 'order')} placed on this device</p>
        )}
      </header>

      {orders.length === 0 ? (
        <EmptyState
          icon={<FiPackage />}
          title="No orders yet"
          message="Orders you place will show up here so you can check on them later."
        >
          <Link to="/shop" className="button button--primary">
            Start shopping
          </Link>
        </EmptyState>
      ) : (
        <ul className="orders-list">
          {orders.map((order) => (
            <li key={order.id}>
              <OrderCard order={order} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
