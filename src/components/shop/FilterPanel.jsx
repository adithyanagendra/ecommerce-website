import { useMemo } from 'react';
import { FaStar } from 'react-icons/fa6';
import { RATING_OPTIONS } from '../../constants';
import { useCatalog } from '../../context/CatalogContext';
import { getCategorySummaries } from '../../utils/catalog';
import PriceFilter from './PriceFilter';
import './FilterPanel.css';

function FilterOption({ name, label, count, checked, onSelect }) {
  return (
    <label className="filter-option">
      <input
        type="radio"
        className="filter-option__input"
        name={name}
        checked={checked}
        onChange={onSelect}
      />
      <span className="filter-option__label">{label}</span>
      {count !== undefined && <span className="filter-option__count">{count}</span>}
    </label>
  );
}

export default function FilterPanel({ filters, onChange }) {
  const { categories, products } = useCatalog();
  const categorySummaries = useMemo(
    () => getCategorySummaries(categories, products),
    [categories, products],
  );

  return (
    <div className="filter-panel">
      <fieldset className="filter-panel__group">
        <legend className="filter-panel__title">Category</legend>
        <div className="filter-panel__options filter-panel__options--scroll">
          <FilterOption
            name="category"
            label="All categories"
            count={products.length}
            checked={!filters.category}
            onSelect={() => onChange({ category: '' })}
          />
          {categorySummaries.map((category) => (
            <FilterOption
              key={category.slug}
              name="category"
              label={category.name}
              count={category.count}
              checked={filters.category === category.slug}
              onSelect={() => onChange({ category: category.slug })}
            />
          ))}
        </div>
      </fieldset>

      <PriceFilter
        key={`${filters.minPrice}-${filters.maxPrice}`}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onApply={onChange}
      />

      <fieldset className="filter-panel__group">
        <legend className="filter-panel__title">Customer rating</legend>
        <div className="filter-panel__options">
          <FilterOption
            name="rating"
            label="Any rating"
            checked={filters.minRating === null}
            onSelect={() => onChange({ minRating: null })}
          />
          {RATING_OPTIONS.map((rating) => (
            <FilterOption
              key={rating}
              name="rating"
              label={
                <>
                  <FaStar className="filter-option__star" aria-hidden="true" />
                  {rating} &amp; up
                </>
              }
              checked={filters.minRating === rating}
              onSelect={() => onChange({ minRating: rating })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}
