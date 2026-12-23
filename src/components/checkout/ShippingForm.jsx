import FormField from '../common/FormField';
import './ShippingForm.css';

const FIELDS = [
  { name: 'fullName', label: 'Full name', autoComplete: 'name', wide: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
  { name: 'address', label: 'Street address', autoComplete: 'street-address', wide: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State / Region', autoComplete: 'address-level1' },
  { name: 'postalCode', label: 'Postal code', autoComplete: 'postal-code' },
  { name: 'country', label: 'Country', autoComplete: 'country-name' },
];

export default function ShippingForm({ values, getError, onChange, onBlur }) {
  return (
    <div className="shipping-form">
      {FIELDS.map(({ wide, type = 'text', ...field }) => (
        <FormField
          key={field.name}
          {...field}
          type={type}
          className={wide ? 'shipping-form__field--wide' : undefined}
          value={values[field.name]}
          error={getError(field.name)}
          onChange={onChange}
          onBlur={onBlur}
          required
        />
      ))}
    </div>
  );
}
