import { FiHeart, FiRotateCcw, FiTruck, FiZap } from 'react-icons/fi';
import { FREE_SHIPPING_THRESHOLD } from '../../constants';
import { formatPrice } from '../../utils/format';
import './Perks.css';

const PERKS = [
  {
    title: 'Free shipping',
    text: `On orders over ${formatPrice(FREE_SHIPPING_THRESHOLD, { whole: true })}`,
    icon: <FiTruck aria-hidden="true" />,
  },
  {
    title: 'Express delivery',
    text: 'Choose 1-2 day delivery at checkout',
    icon: <FiZap aria-hidden="true" />,
  },
  {
    title: 'Clear return policies',
    text: 'Listed on every product page',
    icon: <FiRotateCcw aria-hidden="true" />,
  },
  {
    title: 'Saved for later',
    text: 'Your cart and wishlist stay on this device',
    icon: <FiHeart aria-hidden="true" />,
  },
];

export default function Perks() {
  return (
    <div className="container">
      <ul className="perks" aria-label="Why shop with us">
        {PERKS.map((perk) => (
          <li key={perk.title} className="perk">
            <span className="perk__icon">{perk.icon}</span>
            <span>
              <span className="perk__title">{perk.title}</span>
              <span className="perk__text">{perk.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
