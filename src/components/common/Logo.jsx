import { Link } from 'react-router-dom';
import { STORE_NAME } from '../../constants';
import './Logo.css';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label={`${STORE_NAME} home`} onClick={onClick}>
      <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" fill="currentColor" />
        <path
          d="M9.5 12.5h13l-1.2 10.2a2.5 2.5 0 0 1-2.5 2.3h-5.6a2.5 2.5 0 0 1-2.5-2.3z"
          fill="#fff"
        />
        <path
          d="M12.5 12.5V11a3.5 3.5 0 0 1 7 0v1.5"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="logo__text">
        Cart<span className="logo__accent">ora</span>
      </span>
    </Link>
  );
}
