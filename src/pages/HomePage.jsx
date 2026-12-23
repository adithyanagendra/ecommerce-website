import { useMemo } from 'react';
import ErrorState from '../components/common/ErrorState';
import SectionHeader from '../components/common/SectionHeader';
import CategoryTiles from '../components/home/CategoryTiles';
import Hero from '../components/home/Hero';
import Perks from '../components/home/Perks';
import ProductSection from '../components/home/ProductSection';
import { useCatalog } from '../context/CatalogContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { sortProducts } from '../utils/catalog';
import './HomePage.css';

const SECTION_SIZE = 8;

export default function HomePage() {
  const { products, categories, isLoading, isError, retry } = useCatalog();
  useDocumentTitle();

  const topRated = useMemo(
    () => sortProducts(products, 'rating').slice(0, SECTION_SIZE),
    [products],
  );
  const bestDeals = useMemo(
    () => sortProducts(products, 'discount').slice(0, SECTION_SIZE),
    [products],
  );

  return (
    <div className="home">
      <Hero featured={topRated} isLoading={isLoading} />
      <Perks />

      {isError ? (
        <div className="container section">
          <ErrorState title="We couldn't load the store" onRetry={retry} />
        </div>
      ) : (
        <>
          <section className="section" aria-labelledby="categories-heading">
            <div className="container">
              <SectionHeader
                id="categories-heading"
                title="Shop by category"
                description="Find exactly what you are looking for"
                linkTo="/shop"
                linkLabel="Browse all"
              />
              <CategoryTiles categories={categories} products={products} isLoading={isLoading} />
            </div>
          </section>

          <ProductSection
            id="top-rated-heading"
            title="Top rated"
            description="Customer favourites with the highest ratings"
            linkTo="/shop?sort=rating"
            products={topRated}
            isLoading={isLoading}
          />

          <ProductSection
            id="best-deals-heading"
            title="Best deals"
            description="The biggest discounts in the store right now"
            linkTo="/shop?sort=discount"
            products={bestDeals}
            isLoading={isLoading}
          />
        </>
      )}
    </div>
  );
}
