import { FaRegStar, FaStar, FaStarHalfStroke } from 'react-icons/fa6';
import { pluralize } from '../../utils/format';
import './Rating.css';

const STAR_COUNT = 5;

function renderStar(rating, index) {
  const fill = rating - index;
  if (fill >= 0.75) return <FaStar key={index} />;
  if (fill >= 0.25) return <FaStarHalfStroke key={index} />;
  return <FaRegStar key={index} />;
}

export default function Rating({ value, reviewCount, size = 'sm' }) {
  return (
    <div className={`rating rating--${size}`}>
      <span className="rating__stars" role="img" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
        {Array.from({ length: STAR_COUNT }, (_, index) => renderStar(value, index))}
      </span>
      <span className="rating__value" aria-hidden="true">
        {value.toFixed(1)}
      </span>
      {reviewCount !== undefined && (
        <span className="rating__count">({pluralize(reviewCount, 'review')})</span>
      )}
    </div>
  );
}
