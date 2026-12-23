import { useCallback, useRef, useState } from 'react';
import { FiHeart, FiMenu, FiShoppingCart } from 'react-icons/fi';
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { pluralize } from '../../utils/format';
import Logo from '../common/Logo';
import SearchBar from '../search/SearchBar';
import CategoryMenu from './CategoryMenu';
import MobileMenu from './MobileMenu';
import './Navbar.css';

function IconLink({ to, label, count, icon }) {
  return (
    <NavLink to={to} className="navbar__icon-link" aria-label={`${label}, ${pluralize(count, 'item')}`}>
      {icon}
      {count > 0 && (
        <span className="navbar__badge" aria-hidden="true">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </NavLink>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const activeQuery = pathname === '/shop' ? (searchParams.get('q') ?? '') : '';

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuToggleRef.current?.focus();
  }, []);

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <button
            ref={menuToggleRef}
            type="button"
            className="icon-button navbar__menu-toggle"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(true)}
          >
            <FiMenu aria-hidden="true" />
          </button>

          <div className="navbar__brand">
            <Logo />
          </div>

          <div className="navbar__categories">
            <CategoryMenu />
          </div>

          <div className="navbar__search">
            <SearchBar key={activeQuery} initialQuery={activeQuery} />
          </div>

          <nav className="navbar__links" aria-label="Main">
            <NavLink to="/shop" className="navbar__link">
              Shop
            </NavLink>
            <Link to="/shop?sort=discount" className="navbar__link">
              Deals
            </Link>
            <NavLink to="/orders" className="navbar__link">
              Orders
            </NavLink>
          </nav>

          <div className="navbar__actions">
            <IconLink
              to="/wishlist"
              label="Wishlist"
              count={wishlistCount}
              icon={<FiHeart aria-hidden="true" />}
            />
            <IconLink
              to="/cart"
              label="Cart"
              count={cartCount}
              icon={<FiShoppingCart aria-hidden="true" />}
            />
          </div>
        </div>
      </header>
      <MobileMenu id="mobile-menu" isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
}
