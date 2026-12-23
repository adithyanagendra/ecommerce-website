import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getCategorySummaries } from '../../utils/catalog';
import { pluralize } from '../../utils/format';
import './CategoryTiles.css';

const SKELETON_COUNT = 12;

export default function CategoryTiles({ categories, products, isLoading }) {
  const summaries = useMemo(
    () => getCategorySummaries(categories, products),
    [categories, products],
  );

  if (isLoading) {
    return (
      <ul className="category-tiles" aria-hidden="true">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index} className="category-tile">
            <span className="skeleton category-tile__media" />
            <span className="skeleton category-tile__placeholder" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="category-tiles">
      {summaries.map((category) => (
        <li key={category.slug}>
          <Link to={`/shop?category=${category.slug}`} className="category-tile">
            <span className="category-tile__media">
              {category.image && (
                <img
                  src={category.image}
                  alt=""
                  className="category-tile__image"
                  width="96"
                  height="96"
                  loading="lazy"
                />
              )}
            </span>
            <span className="category-tile__name">{category.name}</span>
            <span className="category-tile__count">{pluralize(category.count, 'item')}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
