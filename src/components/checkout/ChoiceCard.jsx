import './ChoiceCard.css';

export default function ChoiceCard({ name, value, checked, onChange, icon, title, description, aside }) {
  return (
    <label className={`choice-card${checked ? ' choice-card--selected' : ''}`}>
      <input
        type="radio"
        className="choice-card__input"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
      <span className="choice-card__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="choice-card__body">
        <span className="choice-card__title">{title}</span>
        <span className="choice-card__description">{description}</span>
      </span>
      {aside && <span className="choice-card__aside">{aside}</span>}
    </label>
  );
}
