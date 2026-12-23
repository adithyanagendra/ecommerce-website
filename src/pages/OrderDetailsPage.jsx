import { FiCheckCircle, FiPackage } from 'react-icons/fi';
import { Link, useLocation, useParams } from 'react-router-dom';
import PriceBreakdown from '../components/cart/PriceBreakdown';
import SummaryCard from '../components/cart/SummaryCard';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EmptyState from '../components/common/EmptyState';
import OrderItemList from '../components/order/OrderItemList';
import { useOrders } from '../context/OrdersContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate } from '../utils/format';
import { getEstimatedDelivery, getPaymentMethod } from '../utils/order';
import { getDeliveryOption } from '../utils/pricing';
import './OrderDetailsPage.css';

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const { state } = useLocation();
  const { getOrder } = useOrders();
  const order = getOrder(orderId);
  const isNewOrder = state?.isNewOrder === true;

  useDocumentTitle(order ? `Order ${order.id}` : 'Order not found');

  if (!order) {
    return (
      <div className="container page">
        <header className="page__header">
          <h1 className="page__title">Order details</h1>
        </header>
        <EmptyState
          icon={<FiPackage />}
          title="Order not found"
          message="We couldn't find this order. Orders are saved on the device they were placed on."
        >
          <Link to="/orders" className="button button--primary">
            View your orders
          </Link>
        </EmptyState>
      </div>
    );
  }

  const { shipping } = order;

  return (
    <div className="container page order-page">
      {isNewOrder ? (
        <header className="order-page__confirmation">
          <span className="order-page__confirmation-icon" aria-hidden="true">
            <FiCheckCircle />
          </span>
          <h1 className="page__title">Thank you for your order!</h1>
          <p className="page__subtitle">
            Your order has been placed. This is a demo store, so no payment was taken.
          </p>
        </header>
      ) : (
        <>
          <Breadcrumbs items={[{ label: 'Orders', to: '/orders' }, { label: order.id }]} />
          <header className="page__header">
            <h1 className="page__title">Order details</h1>
          </header>
        </>
      )}

      <dl className="order-page__meta">
        <div>
          <dt>Order ID</dt>
          <dd className="order-page__id">{order.id}</dd>
        </div>
        <div>
          <dt>Placed on</dt>
          <dd>{formatDate(order.createdAt)}</dd>
        </div>
        <div>
          <dt>Estimated delivery</dt>
          <dd>{formatDate(getEstimatedDelivery(order))}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <span className="badge badge--success">{order.status}</span>
          </dd>
        </div>
      </dl>

      <div className="order-page__layout">
        <div className="order-page__details">
          <section className="order-page__section" aria-labelledby="shipping-address-heading">
            <h2 id="shipping-address-heading" className="order-page__heading">
              Shipping address
            </h2>
            <address className="order-page__address">
              <strong>{shipping.fullName}</strong>
              <span>{shipping.address}</span>
              <span>
                {shipping.city}, {shipping.state} {shipping.postalCode}
              </span>
              <span>{shipping.country}</span>
              <span className="order-page__contact">
                {shipping.email} | {shipping.phone}
              </span>
            </address>
          </section>

          <section className="order-page__section" aria-labelledby="delivery-payment-heading">
            <h2 id="delivery-payment-heading" className="order-page__heading">
              Delivery and payment
            </h2>
            <dl className="order-page__list">
              <div>
                <dt>Delivery</dt>
                <dd>{getDeliveryOption(order.deliveryId).label}</dd>
              </div>
              <div>
                <dt>Payment</dt>
                <dd>{getPaymentMethod(order.paymentId).label} (simulated)</dd>
              </div>
            </dl>
          </section>
        </div>

        <SummaryCard title="Items">
          <OrderItemList items={order.items} />
          <PriceBreakdown totals={order.totals} />
        </SummaryCard>
      </div>

      <div className="order-page__actions">
        <Link to="/shop" className="button button--primary">
          Continue shopping
        </Link>
        <Link to="/orders" className="button button--secondary">
          View all orders
        </Link>
      </div>
    </div>
  );
}
