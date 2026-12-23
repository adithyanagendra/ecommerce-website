import { useCatalog } from '../../context/CatalogContext';
import SectionHeader from '../common/SectionHeader';
import ProductGrid from './ProductGrid';

const RELATED_LIMIT = 4;

export default function RelatedProducts({ product }) {
  const { products, getCategoryName } = useCatalog();
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, RELATED_LIMIT);

  if (related.length === 0) return null;

  return (
    <section className="section" aria-labelledby="related-products-heading">
      <SectionHeader
        id="related-products-heading"
        title="You may also like"
        description={`More from ${getCategoryName(product.category)}`}
        linkTo={`/shop?category=${product.category}`}
        linkLabel="See all"
      />
      <ProductGrid products={related} />
    </section>
  );
}
