import { describe, expect, it } from 'vitest';
import { validateShipping } from './validation';

const validValues = {
  fullName: 'Test Customer',
  email: 'customer@example.com',
  phone: '+1 555 010 0199',
  address: '221 Market Street',
  city: 'Springfield',
  state: 'Oregon',
  postalCode: '97403',
  country: 'United States',
};

describe('validateShipping', () => {
  it('accepts a complete address', () => {
    expect(validateShipping(validValues)).toEqual({});
  });

  it('requires every field', () => {
    const emptyValues = Object.fromEntries(Object.keys(validValues).map((key) => [key, '  ']));

    expect(validateShipping(emptyValues)).toEqual({
      fullName: 'Enter your full name',
      email: 'Enter your email address',
      phone: 'Enter your phone number',
      address: 'Enter your street address',
      city: 'Enter your city',
      state: 'Enter your state or region',
      postalCode: 'Enter your postal code',
      country: 'Enter your country',
    });
  });

  it('rejects malformed contact details', () => {
    const errors = validateShipping({
      ...validValues,
      email: 'customer@example',
      phone: '12-34',
      postalCode: '#1',
    });

    expect(errors).toEqual({
      email: 'Enter a valid email address',
      phone: 'Enter a valid phone number',
      postalCode: 'Enter a valid postal code',
    });
  });

  it('accepts alphanumeric postal codes', () => {
    expect(validateShipping({ ...validValues, postalCode: 'SW1A 1AA' })).toEqual({});
  });
});
