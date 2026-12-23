import { useId, useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCatalog } from '../../context/CatalogContext';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { searchProducts } from '../../utils/catalog';
import { formatCategory, formatPrice } from '../../utils/format';
import { getFinalPrice } from '../../utils/pricing';
import './SearchBar.css';

const MIN_QUERY_LENGTH = 2;
const MAX_SUGGESTIONS = 6;

function HighlightedText({ text, query }) {
  const start = text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;

  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark>{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
}

export default function SearchBar({ initialQuery = '' }) {
  const { products } = useCatalog();
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debouncedQuery = useDebouncedValue(query.trim());
  const inputId = useId();
  const listboxId = useId();

  const suggestions = useMemo(
    () =>
      debouncedQuery.length >= MIN_QUERY_LENGTH
        ? searchProducts(products, debouncedQuery, MAX_SUGGESTIONS)
        : [],
    [products, debouncedQuery],
  );

  const isExpanded =
    isOpen &&
    query.trim().length >= MIN_QUERY_LENGTH &&
    debouncedQuery.length >= MIN_QUERY_LENGTH;
  const hasSuggestions = isExpanded && suggestions.length > 0;
  const getOptionId = (index) => `${listboxId}-option-${index}`;

  function closeSuggestions() {
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleChange(event) {
    setQuery(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  }

  function selectProduct(product) {
    closeSuggestions();
    setQuery('');
    navigate(`/products/${product.id}`);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const term = query.trim();
    closeSuggestions();
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : '/shop');
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      closeSuggestions();
      return;
    }

    if (!hasSuggestions) {
      if (event.key === 'ArrowDown') setIsOpen(true);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? suggestions.length - 1 : index - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      selectProduct(suggestions[activeIndex]);
    }
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="visually-hidden">
        Search products
      </label>
      <FiSearch className="search__icon" aria-hidden="true" />
      <input
        id={inputId}
        className="search__input"
        type="search"
        role="combobox"
        placeholder="Search products, brands and categories"
        autoComplete="off"
        enterKeyHint="search"
        value={query}
        onChange={handleChange}
        onFocus={() => setIsOpen(true)}
        onBlur={closeSuggestions}
        onKeyDown={handleKeyDown}
        aria-autocomplete="list"
        aria-expanded={hasSuggestions}
        aria-controls={listboxId}
        aria-activedescendant={
          hasSuggestions && activeIndex >= 0 ? getOptionId(activeIndex) : undefined
        }
      />

      <ul
        id={listboxId}
        role="listbox"
        aria-label="Product suggestions"
        className="search__popup search__listbox"
        hidden={!hasSuggestions}
      >
        {hasSuggestions &&
          suggestions.map((product, index) => (
            <li
              key={product.id}
              id={getOptionId(index)}
              role="option"
              aria-selected={index === activeIndex}
              className={`search__option${index === activeIndex ? ' search__option--active' : ''}`}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => selectProduct(product)}
            >
              <img
                src={product.thumbnail}
                alt=""
                className="search__thumb"
                width="44"
                height="44"
                loading="lazy"
              />
              <span className="search__option-text">
                <span className="search__option-title">
                  <HighlightedText text={product.title} query={debouncedQuery} />
                </span>
                <span className="search__option-meta">{formatCategory(product.category)}</span>
              </span>
              <span className="search__option-price">{formatPrice(getFinalPrice(product))}</span>
            </li>
          ))}
      </ul>

      {isExpanded && suggestions.length === 0 && (
        <p className="search__popup search__empty" role="status">
          No products match &ldquo;{debouncedQuery}&rdquo;
        </p>
      )}
    </form>
  );
}
