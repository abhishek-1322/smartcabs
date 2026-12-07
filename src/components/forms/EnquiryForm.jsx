import FormField from './FormField.jsx';
import RecaptchaNotice from './RecaptchaNotice.jsx';
import useEnquiryForm from '../../hooks/useEnquiryForm.js';
import { FORM_MESSAGES } from '../../data/forms.js';
import { ArrowRightIcon, CheckCircleIcon, PhoneIcon } from '../ui/Icons.jsx';
import { CALL_NOW } from '../../data/site.js';
import './forms.css';

const GROUP_LABELS = {
  trip: 'Trip details',
  onward: 'Onward journey',
  return: 'Return journey',
  contact: 'Your details',
};

/**
 * Generic enquiry form (validation, submission and messages come from useEnquiryForm).
 *  layout: 'booking' – fields grouped in fieldsets on a responsive grid (booking card)
 *          'contact' – single column (Contact Us card, chat panel)
 *  onCancel: optional – renders a Cancel link next to the submit button
 */
export default function EnquiryForm({ formId, layout = 'contact', showTitle = true, onCancel, submitLabel }) {
  const { form, values, errors, status, setValue, handleSubmit, reset } = useEnquiryForm(formId);
  const sending = status === 'sending';
  const field = (f) => <FormField key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={setValue} />;

  if (status === 'success') {
    return (
      <div className="enquiry-form form-success" role="status">
        <CheckCircleIcon size={48} className="form-success__icon" />
        <p className="form-success__text">{form.successMessage}</p>
        <button type="button" className="form-success__again" onClick={reset}>Send another request</button>
      </div>
    );
  }

  const groups = [];
  form.fields.forEach((f) => {
    const g = layout === 'booking' && f.group ? f.group : 'all';
    let entry = groups.find((x) => x.id === g);
    if (!entry) groups.push((entry = { id: g, fields: [] }));
    entry.fields.push(f);
  });

  return (
    <form className={`enquiry-form enquiry-form--${layout}`} onSubmit={handleSubmit} noValidate aria-live="polite">
      <input type="text" name="_app_id" autoComplete="off" tabIndex={-1} defaultValue="" style={{ display: 'none' }} />
      {showTitle && <h4 className="enquiry-form__title">{form.title}</h4>}

      {groups.map((g) =>
        g.id === 'all' ? (
          <div className="enquiry-form__fields" key={g.id}>{g.fields.map(field)}</div>
        ) : (
          <fieldset className={`enquiry-form__group enquiry-form__group--${g.id}`} key={g.id}>
            <legend className="enquiry-form__legend">{GROUP_LABELS[g.id]}</legend>
            <div className="enquiry-form__grid">{g.fields.map(field)}</div>
          </fieldset>
        ),
      )}

      {status === 'error' && !Object.keys(errors).length && (
        <div className="form-error form-error--banner" role="alert">
          <p>{FORM_MESSAGES.failure}</p>
          <a href={CALL_NOW.href} className="form-error__call"><PhoneIcon size={16} /> {CALL_NOW.label}: {CALL_NOW.number}</a>
        </div>
      )}

      <div className="enquiry-form__controls">
        <button type="submit" className="btn btn--primary btn--pill enquiry-form__submit" disabled={sending}>
          {sending ? (
            <><span className="spinner" aria-hidden="true" />{FORM_MESSAGES.sending}</>
          ) : (
            <>{submitLabel || form.submitLabel}<ArrowRightIcon size={18} /></>
          )}
        </button>
        {onCancel && <button type="button" className="enquiry-form__cancel" onClick={onCancel}>Cancel</button>}
      </div>
      <RecaptchaNotice />
    </form>
  );
}
