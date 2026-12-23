import { useEffect, useRef } from 'react';
import {
  FiHeart,
  FiHome,
  FiPackage,
  FiShoppingBag,
  FiShoppingCart,
  FiTag,
  FiX,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import Logo from '../common/Logo';
import './MobileMenu.css';

const LINKS = [
  { to: '/', label: 'Home', icon: <FiHome aria-hidden="true" /> },
  { to: '/shop', label: 'Shop all products', icon: <FiShoppingBag aria-hidden="true" /> },
  { to: '/shop?sort=discount', label: 'Best deals', icon: <FiTag aria-hidden="true" /> },
  { to: '/wishlist', label: 'Wishlist', icon: <FiHeart aria-hidden="true" /> },
  { to: '/cart', label: 'Cart', icon: <FiShoppingCart aria-hidden="true" /> },
  { to: '/orders', label: 'Orders', icon: <FiPackage aria-hidden="true" /> },
];

export default function MobileMenu({ id, isOpen, onClose }) {
  const { categories } = useCatalog();
  const closeButtonRef = useRef(null);
  const headingId = `${id}-categories`;

  useEscapeKey(isOpen, onClose);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  return (
    <div className={`mobile-menu${isOpen ? ' mobile-menu--open' : ''}`}>
      <div className="mobile-menu__backdrop" aria-hidden="true" onClick={onClose} />
      <div id={id} className="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="mobile-menu__header">
          <Logo onClick={onClose} />
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            aria-label="Close menu"
            onClick={onClose}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul className="mobile-menu__links">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="mobile-menu__link" onClick={onClose}>
                  {link.icon}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {categories.length > 0 && (
          <section className="mobile-menu__section" aria-labelledby={headingId}>
            <h2 id={headingId} className="mobile-menu__heading">
              Categories
            </h2>
            <ul className="mobile-menu__categories">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/shop?category=${category.slug}`}
                    className="mobile-menu__category"
                    onClick={onClose}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
