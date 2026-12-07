import { useState, useCallback } from 'react';
import { FORMS, validateForm, validateField } from '../data/forms.js';
import { submitForm } from '../utils/api.js';

// Manages values, validation (same rules/messages as the live site) and submission.
export default function useEnquiryForm(formId) {
  const form = FORMS[formId];
  const empty = Object.fromEntries(form.fields.map((f) => [f.name, '']));
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const setValue = useCallback(
    (name, value) => {
      setValues((v) => ({ ...v, [name]: value }));
      if (submitted) {
        const field = form.fields.find((f) => f.name === name);
        setErrors((e) => {
          const next = { ...e };
          const err = validateField(field, value);
          if (err) next[name] = err; else delete next[name];
          return next;
        });
      }
    },
    [form, submitted],
  );

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (status === 'sending') return;
      setSubmitted(true);
      const errs = validateForm(formId, values);
      setErrors(errs);
      if (Object.keys(errs).length) {
        const first = form.fields.find((f) => errs[f.name]);
        event.currentTarget.querySelector(`[name="${first.name}"]`)?.focus();
        return;
      }
      setStatus('sending');
      const honeypot = event.currentTarget.querySelector('input[name="_app_id"]')?.value;
      const result = await submitForm(formId, { ...values, _app_id: honeypot });
      if (result.ok) {
        setStatus('success');
      } else {
        if (result.errors) setErrors(result.errors);
        setStatus('error');
      }
    },
    [form, formId, status, values],
  );

  const reset = useCallback(() => {
    setValues(empty);
    setErrors({});
    setSubmitted(false);
    setStatus('idle');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formId]);

  return { form, values, errors, status, setValue, handleSubmit, reset };
}
