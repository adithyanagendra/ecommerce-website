import { useId } from 'react';
import { SORT_OPTIONS } from '../../constants';
import './SortSelect.css';

export default function SortSelect({ value, onChange }) {
  const id = useId();

  return (
    <div className="sort-select">
      <label htmlFor={id} className="sort-select__label">
        Sort by
      </label>
      <select
        id={id}
        className="select sort-select__control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
