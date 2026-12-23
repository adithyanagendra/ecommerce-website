import { useCallback, useId, useRef, useState } from 'react';
import { FiArrowRight, FiChevronDown, FiGrid } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useEscapeKey } from '../../hooks/useEscapeKey';
import './CategoryMenu.css';

export default function CategoryMenu() {
  const { categories, isLoading } = useCatalog();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const toggleRef = useRef(null);
  const panelId = useId();

  const close = useCallback(() => setIsOpen(false), []);
  const closeAndRefocus = useCallback(() => {
    setIsOpen(false);
    toggleRef.current?.focus();
  }, []);

  useClickOutside(containerRef, isOpen, close);
  useEscapeKey(isOpen, closeAndRefocus);

  return (
    <div className="category-menu" ref={containerRef}>
      <button
        ref={toggleRef}
        type="button"
        className="category-menu__toggle"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <FiGrid aria-hidden="true" />
        Categories
        <FiChevronDown aria-hidden="true" className="category-menu__chevron" />
      </button>

      <div id={panelId} className="category-menu__panel" hidden={!isOpen}>
        {categories.length > 0 ? (
          <ul className="category-menu__list">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/shop?category=${category.slug}`}
                  className="category-menu__link"
                  onClick={close}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="category-menu__status">
            {isLoading ? 'Loading categories...' : 'Categories are unavailable right now.'}
          </p>
        )}
        <Link to="/shop" className="category-menu__all" onClick={close}>
          Browse all products
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
