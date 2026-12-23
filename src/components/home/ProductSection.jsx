import SectionHeader from '../common/SectionHeader';
import ProductGrid from '../product/ProductGrid';
import ProductGridSkeleton from '../product/ProductGridSkeleton';

export default function ProductSection({ id, title, description, linkTo, products, isLoading }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="container">
        <SectionHeader id={id} title={title} description={description} linkTo={linkTo} />
        {isLoading ? <ProductGridSkeleton count={4} /> : <ProductGrid products={products} />}
      </div>
    </section>
  );
}
