import { useState } from 'react';
import { FiLock, FiShoppingCart } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import PriceBreakdown from '../components/cart/PriceBreakdown';
import SummaryCard from '../components/cart/SummaryCard';
import DeliveryOptions from '../components/checkout/DeliveryOptions';
import PaymentOptions from '../components/checkout/PaymentOptions';
import ShippingForm from '../components/checkout/ShippingForm';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EmptyState from '../components/common/EmptyState';
import OrderItemList from '../components/order/OrderItemList';
import { DELIVERY_OPTIONS, PAYMENT_METHODS } from '../constants';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useForm } from '../hooks/useForm';
import { createOrder } from '../utils/order';
import { calculateTotals } from '../utils/pricing';
import { validateShipping } from '../utils/validation';
import './CheckoutPage.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
};

function trimValues(values) {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
}

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const form = useForm(INITIAL_VALUES, validateShipping);
  const [deliveryId, setDeliveryId] = useState(DELIVERY_OPTIONS[0].id);
  const [paymentId, setPaymentId] = useState(PAYMENT_METHODS[0].id);
  const totals = calculateTotals(items, deliveryId);

  useDocumentTitle('Checkout');

  if (items.length === 0) {
    return (
      <div className="container page">
        <header className="page__header">
          <h1 className="page__title">Checkout</h1>
        </header>
        <EmptyState
          icon={<FiShoppingCart />}
          title="Your cart is empty"
          message="Add a few products to your cart before checking out."
        >
          <Link to="/shop" className="button button--primary">
            Browse products
          </Link>
        </EmptyState>
      </div>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.isValid) {
      form.touchAll();
      const [firstInvalidField] = Object.keys(form.errors);
      event.currentTarget.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    const order = createOrder({
      items,
      shipping: trimValues(form.values),
      deliveryId,
      paymentId,
    });
    addOrder(order);
    clearCart();
    navigate(`/orders/${order.id}`, { replace: true, state: { isNewOrder: true } });
  }

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <header className="page__header">
        <h1 className="page__title">Checkout</h1>
      </header>

      <form className="checkout" onSubmit={handleSubmit} noValidate>
        <div className="checkout__steps">
          <section className="checkout__section" aria-labelledby="shipping-heading">
            <h2 id="shipping-heading" className="checkout__heading">
              <span className="checkout__step" aria-hidden="true">
                1
              </span>
              Shipping address
            </h2>
            <ShippingForm
              values={form.values}
              getError={form.getError}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />
          </section>

          <section className="checkout__section" aria-labelledby="delivery-heading">
            <h2 id="delivery-heading" className="checkout__heading">
              <span className="checkout__step" aria-hidden="true">
                2
              </span>
              Delivery method
            </h2>
            <DeliveryOptions
              value={deliveryId}
              subtotal={totals.subtotal}
              onChange={setDeliveryId}
              labelledBy="delivery-heading"
            />
          </section>

          <section className="checkout__section" aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="checkout__heading">
              <span className="checkout__step" aria-hidden="true">
                3
              </span>
              Payment method
            </h2>
            <PaymentOptions value={paymentId} onChange={setPaymentId} labelledBy="payment-heading" />
          </section>
        </div>

        <SummaryCard title="Order summary">
          <OrderItemList items={items} />
          <PriceBreakdown totals={totals} />
          <button type="submit" className="button button--primary button--lg button--block">
            <FiLock aria-hidden="true" />
            Place order
          </button>
          <p className="checkout__note">Payment is simulated. You will not be charged.</p>
        </SummaryCard>
      </form>
    </div>
  );
}
