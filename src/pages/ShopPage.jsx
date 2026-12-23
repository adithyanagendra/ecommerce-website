import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FiSearch, FiSliders, FiX } from 'react-icons/fi';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import ProductGrid from '../components/product/ProductGrid';
import ProductGridSkeleton from '../components/product/ProductGridSkeleton';
import ActiveFilters from '../components/shop/ActiveFilters';
import FilterPanel from '../components/shop/FilterPanel';
import Pagination from '../components/shop/Pagination';
import SortSelect from '../components/shop/SortSelect';
import { PAGE_SIZE } from '../constants';
import { useCatalog } from '../context/CatalogContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useShopFilters } from '../hooks/useShopFilters';
import { countActiveFilters, filterProducts, paginate, sortProducts } from '../utils/catalog';
import { pluralize } from '../utils/format';
import './ShopPage.css';

function getTitle({ query, category }, getCategoryName) {
  if (query) return `Results for "${query}"`;
  if (category) return getCategoryName(category);
  return 'All products';
}

function getResultSummary({ isLoading, total, start, end }) {
  if (isLoading) return 'Loading products...';
  if (total === 0) return 'No products found';
  return `Showing ${start + 1}-${end} of ${pluralize(total, 'product')}`;
}

function ShopResults({ isLoading, isError, onRetry, pageData, total, onPageChange, onReset }) {
  if (isLoading) return <ProductGridSkeleton count={PAGE_SIZE} variant="sidebar" />;

  if (isError) return <ErrorState title="We couldn't load products" onRetry={onRetry} />;

  if (total === 0) {
    return (
      <EmptyState
        icon={<FiSearch />}
        title="No products match your filters"
        message="Try a different search term or remove some filters to see more products."
      >
        <button type="button" className="button button--primary" onClick={onReset}>
          Reset all filters
        </button>
      </EmptyState>
    );
  }

  return (
    <>
      <ProductGrid products={pageData.items} variant="sidebar" />
      <Pagination
        page={pageData.page}
        totalPages={pageData.totalPages}
        onPageChange={onPageChange}
      />
    </>
  );
}

export default function ShopPage() {
  const { products, isLoading, isError, retry, getCategoryName } = useCatalog();
  const { filters, updateFilters, resetFilters } = useShopFilters();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeButtonRef = useRef(null);

  const results = useMemo(
    () => sortProducts(filterProducts(products, filters), filters.sort),
    [products, filters],
  );
  const pageData = paginate(results, filters.page, PAGE_SIZE);
  const activeFilterCount = countActiveFilters(filters);
  const title = getTitle(filters, getCategoryName);

  useDocumentTitle(title);
  useBodyScrollLock(isFilterOpen);

  const closeFilters = useCallback(() => {
    setIsFilterOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEscapeKey(isFilterOpen, closeFilters);

  useEffect(() => {
    if (isFilterOpen) closeButtonRef.current?.focus();
  }, [isFilterOpen]);

  function handlePageChange(page) {
    updateFilters({ page });
    window.scrollTo(0, 0);
  }

  return (
    <div className="container page shop">
      <header className="page__header">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            ...(filters.category ? [{ label: getCategoryName(filters.category) }] : []),
          ]}
        />
        <h1 className="page__title">{title}</h1>
        <p className="page__subtitle" aria-live="polite">
          {getResultSummary({
            isLoading,
            total: results.length,
            start: pageData.start,
            end: pageData.end,
          })}
        </p>
      </header>

      <div className="shop__layout">
        <div className={`shop__filters${isFilterOpen ? ' shop__filters--open' : ''}`}>
          <div className="shop__filters-backdrop" aria-hidden="true" onClick={closeFilters} />
          <aside id="shop-filters" className="shop__filters-panel" aria-labelledby="shop-filters-title">
            <div className="shop__filters-header">
              <h2 id="shop-filters-title" className="shop__filters-title">
                Filters
              </h2>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  className="link-button shop__filters-clear"
                  onClick={resetFilters}
                >
                  Clear all
                </button>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                className="icon-button shop__filters-close"
                aria-label="Close filters"
                onClick={closeFilters}
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
            <div className="shop__filters-body">
              <FilterPanel filters={filters} onChange={updateFilters} />
            </div>
            <div className="shop__filters-footer">
              <button
                type="button"
                className="button button--primary button--block"
                onClick={closeFilters}
              >
                Show {pluralize(results.length, 'result')}
              </button>
            </div>
          </aside>
        </div>

        <section className="shop__results" aria-labelledby="shop-results-heading">
          <h2 id="shop-results-heading" className="visually-hidden">
            Products
          </h2>
          <div className="shop__toolbar">
            <button
              ref={toggleRef}
              type="button"
              className="button button--secondary shop__filter-toggle"
              aria-expanded={isFilterOpen}
              aria-controls="shop-filters"
              onClick={() => setIsFilterOpen(true)}
            >
              <FiSliders aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="shop__filter-count">{activeFilterCount}</span>
              )}
            </button>
            <SortSelect value={filters.sort} onChange={(sort) => updateFilters({ sort })} />
          </div>

          <ActiveFilters filters={filters} onChange={updateFilters} onReset={resetFilters} />

          <ShopResults
            isLoading={isLoading}
            isError={isError}
            onRetry={retry}
            pageData={pageData}
            total={results.length}
            onPageChange={handlePageChange}
            onReset={resetFilters}
          />
        </section>
      </div>
    </div>
  );
}
