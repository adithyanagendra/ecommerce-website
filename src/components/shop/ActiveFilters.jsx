import { FiX } from 'react-icons/fi';
import { useCatalog } from '../../context/CatalogContext';
import { formatPrice } from '../../utils/format';
import './ActiveFilters.css';

function formatAmount(value) {
  return formatPrice(value, { whole: Number.isInteger(value) });
}

function formatPriceRange(min, max) {
  if (min !== null && max !== null) return `${formatAmount(min)} - ${formatAmount(max)}`;
  if (min !== null) return `From ${formatAmount(min)}`;
  return `Up to ${formatAmount(max)}`;
}

export default function ActiveFilters({ filters, onChange, onReset }) {
  const { getCategoryName } = useCatalog();
  const chips = [];

  if (filters.query) {
    chips.push({ id: 'query', label: `"${filters.query}"`, changes: { query: '' } });
  }
  if (filters.category) {
    chips.push({ id: 'category', label: getCategoryName(filters.category), changes: { category: '' } });
  }
  if (filters.minPrice !== null || filters.maxPrice !== null) {
    chips.push({
      id: 'price',
      label: formatPriceRange(filters.minPrice, filters.maxPrice),
      changes: { minPrice: null, maxPrice: null },
    });
  }
  if (filters.minRating !== null) {
    chips.push({ id: 'rating', label: `${filters.minRating}+ stars`, changes: { minRating: null } });
  }

  if (chips.length === 0) return null;

  return (
    <div className="active-filters">
      <ul className="active-filters__list" aria-label="Active filters">
        {chips.map((chip) => (
          <li key={chip.id}>
            <button
              type="button"
              className="chip"
              onClick={() => onChange(chip.changes)}
              aria-label={`Remove filter ${chip.label}`}
            >
              {chip.label}
              <FiX aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="link-button" onClick={onReset}>
        Clear all
      </button>
    </div>
  );
}
