import { useId } from 'react';
import './SummaryCard.css';

export default function SummaryCard({ title, children }) {
  const headingId = useId();

  return (
    <aside className="summary-card" aria-labelledby={headingId}>
      <h2 id={headingId} className="summary-card__title">
        {title}
      </h2>
      {children}
    </aside>
  );
}
