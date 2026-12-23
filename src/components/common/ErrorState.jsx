import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';
import EmptyState from './EmptyState';

export default function ErrorState({
  title = 'Something went wrong',
  message = "We couldn't load this content. Check your connection and try again.",
  onRetry,
}) {
  return (
    <EmptyState icon={<FiAlertTriangle />} title={title} message={message} tone="danger" role="alert">
      {onRetry && (
        <button type="button" className="button button--primary" onClick={onRetry}>
          <FiRefreshCw aria-hidden="true" />
          Try again
        </button>
      )}
    </EmptyState>
  );
}
