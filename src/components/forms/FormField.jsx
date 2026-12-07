import { useId } from 'react';

// Floating-label input / bordered textarea, matching GoDaddy's InputFloatLabel & InputTextArea.
export default function FormField({ field, value, error, onChange }) {
  const id = useId();
  const required = field.required ? '*' : '';
  const label = `${field.label}${required}`;
  const errorId = `${id}-err`;

  return (
    <div className={`form-field form-field--${field.type}`}>
      {field.type === 'textarea' ? (
        <textarea
          id={id}
          name={field.name}
          rows={4}
          className="form-textarea"
          placeholder={label}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          value={value}
          onChange={(e) => onChange(field.name, e.target.value)}
        />
      ) : (
        <div className={`float-label${value ? ' is-filled' : ''}`}>
          <input
            id={id}
            name={field.name}
            type={field.type === 'email' ? 'email' : field.type === 'phone' ? 'tel' : 'text'}
            inputMode={field.type === 'phone' ? 'tel' : undefined}
            autoComplete={field.type === 'email' ? 'email' : field.type === 'phone' ? 'tel' : field.name === 'name' ? 'name' : 'off'}
            className="float-label__input"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            value={value}
            noValidate
            onChange={(e) => onChange(field.name, e.target.value)}
          />
          <label htmlFor={id} className="float-label__label">{label}</label>
        </div>
      )}
      {error && (
        <p id={errorId} className="form-error" role="alertdialog" aria-live="assertive">{error}</p>
      )}
    </div>
  );
}
