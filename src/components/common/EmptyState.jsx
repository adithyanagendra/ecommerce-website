import './EmptyState.css';

export default function EmptyState({ icon, title, message, tone = 'neutral', role, children }) {
  return (
    <div className={`empty-state empty-state--${tone}`} role={role}>
      {icon && (
        <div className="empty-state__icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <h2 className="empty-state__title">{title}</h2>
      {message && <p className="empty-state__message">{message}</p>}
      {children && <div className="empty-state__actions">{children}</div>}
    </div>
  );
}
