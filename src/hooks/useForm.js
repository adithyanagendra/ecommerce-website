import { useState } from 'react';

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = validate(values);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  function touchAll() {
    setTouched(Object.fromEntries(Object.keys(initialValues).map((name) => [name, true])));
  }

  return {
    values,
    errors,
    isValid: Object.keys(errors).length === 0,
    getError: (name) => (touched[name] ? errors[name] : undefined),
    handleChange,
    handleBlur,
    touchAll,
  };
}
