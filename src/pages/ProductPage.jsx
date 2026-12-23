import { FiPackage } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import ProductDetailsSkeleton from '../components/product/ProductDetailsSkeleton';
import ProductGallery from '../components/product/ProductGallery';
import ProductInfo from '../components/product/ProductInfo';
import ProductReviews from '../components/product/ProductReviews';
import RelatedProducts from '../components/product/RelatedProducts';
import { useCatalog } from '../context/CatalogContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProduct } from '../hooks/useProduct';
import './ProductPage.css';

export default function ProductPage() {
  const { productId } = useParams();
  const { product, isLoading, error, retry } = useProduct(productId);
  const { getCategoryName } = useCatalog();
  const isNotFound = error?.status === 404;

  useDocumentTitle(product?.title ?? (isNotFound ? 'Product not found' : undefined));

  if (isLoading) {
    return (
      <div className="container page">
        <ProductDetailsSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page">
        {isNotFound ? (
          <EmptyState
            icon={<FiPackage />}
            title="Product not found"
            message="This product may no longer be available, or the link might be incorrect."
          >
            <Link to="/shop" className="button button--primary">
              Browse products
            </Link>
          </EmptyState>
        ) : (
          <ErrorState title="We couldn't load this product" onRetry={retry} />
        )}
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];
  const categoryName = getCategoryName(product.category);

  return (
    <div className="container page product-page">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: categoryName, to: `/shop?category=${product.category}` },
          { label: product.title },
        ]}
      />

      <div className="product-page__main">
        <ProductGallery images={images} title={product.title} />
        <ProductInfo product={product} />
      </div>

      <ProductReviews reviews={product.reviews} rating={product.rating} />
      <RelatedProducts product={product} />
    </div>
  );
}
