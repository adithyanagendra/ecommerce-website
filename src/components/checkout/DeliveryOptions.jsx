import { FiTruck, FiZap } from 'react-icons/fi';
import { DELIVERY_OPTIONS } from '../../constants';
import { formatPrice } from '../../utils/format';
import { getShippingFee } from '../../utils/pricing';
import ChoiceCard from './ChoiceCard';

const ICONS = {
  standard: <FiTruck />,
  express: <FiZap />,
};

export default function DeliveryOptions({ value, subtotal, onChange, labelledBy }) {
  return (
    <div className="choice-list" role="radiogroup" aria-labelledby={labelledBy}>
      {DELIVERY_OPTIONS.map((option) => {
        const fee = getShippingFee(subtotal, option.id);
        return (
          <ChoiceCard
            key={option.id}
            name="delivery"
            value={option.id}
            checked={value === option.id}
            onChange={onChange}
            icon={ICONS[option.id]}
            title={option.label}
            description={option.description}
            aside={fee === 0 ? 'Free' : formatPrice(fee)}
          />
        );
      })}
    </div>
  );
}
