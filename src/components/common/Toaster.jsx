import { useEffect } from 'react';
import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi';
import './Toaster.css';

const TOAST_DURATION = 3500;

const ICONS = {
  success: <FiCheckCircle aria-hidden="true" />,
  info: <FiInfo aria-hidden="true" />,
  error: <FiAlertCircle aria-hidden="true" />,
};

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <li className={`toast toast--${toast.variant}`}>
      <span className="toast__icon">{ICONS[toast.variant]}</span>
      <p className="toast__message">{toast.message}</p>
      <button
        type="button"
        className="toast__close"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        <FiX aria-hidden="true" />
      </button>
    </li>
  );
}

export default function Toaster({ toasts, onDismiss }) {
  return (
    <div className="toaster" role="status" aria-live="polite">
      <ul className="toaster__list">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </ul>
    </div>
  );
}
