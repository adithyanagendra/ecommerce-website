import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './SectionHeader.css';

export default function SectionHeader({ id, title, description, linkTo, linkLabel = 'View all' }) {
  return (
    <div className="section-header">
      <div>
        <h2 id={id} className="section-header__title">
          {title}
        </h2>
        {description && <p className="section-header__description">{description}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className="section-header__link">
          {linkLabel}
          <FiArrowRight aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
