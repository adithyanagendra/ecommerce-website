import { useId } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import './FormField.css';

export default function FormField({ label, error, className = '', ...inputProps }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={`form-field ${className}`.trim()}>
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="input"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="form-field__error">
          <FiAlertCircle aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
