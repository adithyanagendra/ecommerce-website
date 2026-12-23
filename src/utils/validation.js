const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s()-]+$/;
const POSTAL_CODE_PATTERN = /^[a-z0-9][a-z0-9 -]{1,8}[a-z0-9]$/i;

const required = (message) => (value) => (value.trim() ? null : message);

const minLength = (length, message) => (value) =>
  value.trim().length >= length ? null : message;

const matches = (pattern, message) => (value) => (pattern.test(value.trim()) ? null : message);

const phoneNumber = (message) => (value) => {
  const digits = value.replace(/\D/g, '');
  const isValid = PHONE_PATTERN.test(value.trim()) && digits.length >= 7 && digits.length <= 15;
  return isValid ? null : message;
};

const SHIPPING_RULES = {
  fullName: [required('Enter your full name'), minLength(3, 'Name must be at least 3 characters')],
  email: [required('Enter your email address'), matches(EMAIL_PATTERN, 'Enter a valid email address')],
  phone: [required('Enter your phone number'), phoneNumber('Enter a valid phone number')],
  address: [required('Enter your street address'), minLength(5, 'Enter your full street address')],
  city: [required('Enter your city')],
  state: [required('Enter your state or region')],
  postalCode: [
    required('Enter your postal code'),
    matches(POSTAL_CODE_PATTERN, 'Enter a valid postal code'),
  ],
  country: [required('Enter your country')],
};

export function validateShipping(values) {
  const errors = {};

  for (const [field, rules] of Object.entries(SHIPPING_RULES)) {
    const value = values[field] ?? '';
    const message = rules.map((rule) => rule(value)).find(Boolean);
    if (message) errors[field] = message;
  }

  return errors;
}
