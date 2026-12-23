import { FiMinus, FiPlus } from 'react-icons/fi';
import './QuantitySelector.css';

export default function QuantitySelector({ value, max, min = 1, onChange, label = 'Quantity' }) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button
        type="button"
        className="quantity__button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <FiMinus aria-hidden="true" />
      </button>
      <output className="quantity__value" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className="quantity__button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <FiPlus aria-hidden="true" />
      </button>
    </div>
  );
}
