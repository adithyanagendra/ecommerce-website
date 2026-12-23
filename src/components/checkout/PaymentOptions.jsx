import { FiCreditCard, FiDollarSign, FiInfo, FiSmartphone } from 'react-icons/fi';
import { PAYMENT_METHODS } from '../../constants';
import ChoiceCard from './ChoiceCard';
import './PaymentOptions.css';

const ICONS = {
  cod: <FiDollarSign />,
  upi: <FiSmartphone />,
  card: <FiCreditCard />,
};

export default function PaymentOptions({ value, onChange, labelledBy }) {
  return (
    <div className="payment-options">
      <p className="notice">
        <FiInfo aria-hidden="true" />
        <span>
          <strong>Simulated payment.</strong> This is a demo store: no card, UPI or bank details
          are collected and nothing is charged.
        </span>
      </p>
      <div className="choice-list" role="radiogroup" aria-labelledby={labelledBy}>
        {PAYMENT_METHODS.map((method) => (
          <ChoiceCard
            key={method.id}
            name="payment"
            value={method.id}
            checked={value === method.id}
            onChange={onChange}
            icon={ICONS[method.id]}
            title={method.label}
            description={method.description}
          />
        ))}
      </div>
    </div>
  );
}
