import { Link } from 'react-router-dom';
import { FREE_SHIPPING_THRESHOLD, STORE_NAME } from '../../constants';
import { formatPrice } from '../../utils/format';
import Logo from '../common/Logo';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

const LINK_GROUPS = [
  {
    title: 'Shop',
    links: [
      { to: '/shop', label: 'All products' },
      { to: '/shop?sort=discount', label: 'Best deals' },
      { to: '/shop?sort=rating', label: 'Top rated' },
    ],
  },
  {
    title: 'Your account',
    links: [
      { to: '/cart', label: 'Cart' },
      { to: '/wishlist', label: 'Wishlist' },
      { to: '/orders', label: 'Orders' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">
            Everyday essentials across beauty, tech, fashion and home, with free shipping on orders
            over {formatPrice(FREE_SHIPPING_THRESHOLD, { whole: true })}.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="footer__heading">{group.title}</h2>
              <ul className="footer__links">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {CURRENT_YEAR} {STORE_NAME}. Demo storefront: orders and payments are simulated.
        </p>
        <p>
          Product data from{' '}
          <a href="https://dummyjson.com" target="_blank" rel="noreferrer" className="footer__link">
            DummyJSON
          </a>
        </p>
      </div>
    </footer>
  );
}
