import './PriceFilter.css';

function parsePrice(value) {
  if (value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export default function PriceFilter({ minPrice, maxPrice, onApply }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const min = parsePrice(data.get('minPrice'));
    const max = parsePrice(data.get('maxPrice'));
    const isReversed = min !== null && max !== null && min > max;

    onApply({
      minPrice: isReversed ? max : min,
      maxPrice: isReversed ? min : max,
    });
  }

  return (
    <form className="filter-panel__group price-filter" onSubmit={handleSubmit}>
      <fieldset>
        <legend className="filter-panel__title">Price</legend>
        <div className="price-filter__inputs">
          <label className="price-filter__field">
            <span className="price-filter__label">Min</span>
            <input
              className="input"
              type="number"
              name="minPrice"
              min="0"
              step="any"
              inputMode="decimal"
              placeholder="$0"
              defaultValue={minPrice ?? ''}
            />
          </label>
          <span className="price-filter__separator" aria-hidden="true">
            to
          </span>
          <label className="price-filter__field">
            <span className="price-filter__label">Max</span>
            <input
              className="input"
              type="number"
              name="maxPrice"
              min="0"
              step="any"
              inputMode="decimal"
              placeholder="Any"
              defaultValue={maxPrice ?? ''}
            />
          </label>
        </div>
        <button type="submit" className="button button--secondary button--sm button--block">
          Apply price
        </button>
      </fieldset>
    </form>
  );
}
