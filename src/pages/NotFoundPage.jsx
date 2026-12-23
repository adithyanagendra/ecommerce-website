import { FiHome } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <div className="container page not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1 className="page__title">Page not found</h1>
      <p className="not-found__text">
        The page you are looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="button button--primary">
          <FiHome aria-hidden="true" />
          Back to home
        </Link>
        <Link to="/shop" className="button button--secondary">
          Browse products
        </Link>
      </div>
    </div>
  );
}
