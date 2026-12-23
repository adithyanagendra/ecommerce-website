import { formatDate, pluralize } from '../../utils/format';
import Rating from '../common/Rating';
import './ProductReviews.css';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function ProductReviews({ reviews = [], rating }) {
  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-heading">
      <div className="reviews__header">
        <h2 id="reviews-heading" className="reviews__title">
          Customer reviews
        </h2>
        <div className="reviews__summary">
          <span className="reviews__score">{rating.toFixed(1)}</span>
          <div>
            <Rating value={rating} size="md" />
            <p className="reviews__count">Based on {pluralize(reviews.length, 'review')}</p>
          </div>
        </div>
      </div>

      {reviews.length === 0 ? (
        <p className="reviews__empty">No reviews yet for this product.</p>
      ) : (
        <ul className="reviews__list">
          {reviews.map((review, index) => (
            <li key={`${review.reviewerName}-${index}`} className="review">
              <div className="review__header">
                <span className="review__avatar" aria-hidden="true">
                  {getInitials(review.reviewerName)}
                </span>
                <div className="review__meta">
                  <p className="review__author">{review.reviewerName}</p>
                  <time className="review__date" dateTime={review.date}>
                    {formatDate(review.date)}
                  </time>
                </div>
                <Rating value={review.rating} size="xs" />
              </div>
              <p className="review__comment">{review.comment}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
