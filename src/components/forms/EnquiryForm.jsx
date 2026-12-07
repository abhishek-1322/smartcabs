import FormField from './FormField.jsx';
import RecaptchaNotice from './RecaptchaNotice.jsx';
import useEnquiryForm from '../../hooks/useEnquiryForm.js';
import { FORM_MESSAGES } from '../../data/forms.js';
import './forms.css';

/**
 * Generic form used by every enquiry widget.
 *  layout: 'columns'  – two field columns (One Way Service)
 *          'stacked'  – single column, full-width dark submit, notice below (Round-Trip)
 *          'contact'  – single column with Send + Cancel (Contact Us)
 *  theme:  'light' | 'primary' (yellow section colours)
 */
export default function EnquiryForm({ formId, layout = 'stacked', theme = 'light', titleAlign = 'left', onCancel, showTitle = true }) {
  const { form, values, errors, status, setValue, handleSubmit } = useEnquiryForm(formId);
  const sending = status === 'sending';
  const field = (f) => <FormField key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={setValue} />;

  if (status === 'success') {
    return (
      <div className={`enquiry-form enquiry-form--${theme}`}>
        <p className="form-success" role="status">{form.successMessage}</p>
      </div>
    );
  }

  const submitBtn = (
    <button
      type="submit"
      className={`btn ${layout === 'stacked' ? 'btn--dark btn--block' : 'btn--primary'}`}
      disabled={sending}
    >
      {sending ? FORM_MESSAGES.sending : form.submitLabel}
    </button>
  );
  const failure = status === 'error' && !Object.keys(errors).length && (
    <p className="form-error form-error--banner" role="alert">{FORM_MESSAGES.failure}</p>
  );

  return (
    <form className={`enquiry-form enquiry-form--${theme} enquiry-form--${layout}`} onSubmit={handleSubmit} noValidate aria-live="polite">
      <input type="text" name="_app_id" autoComplete="off" tabIndex={-1} defaultValue="" style={{ display: 'none' }} />
      {showTitle && <h4 className="t-heading-md enquiry-form__title" style={{ textAlign: titleAlign }}>{form.title}</h4>}

      {layout === 'columns' ? (
        <div className="enquiry-form__columns">
          <div className="enquiry-form__col">{form.fields.filter((f) => f.column === 1).map(field)}</div>
          <div className="enquiry-form__col">{form.fields.filter((f) => f.column === 2).map(field)}</div>
        </div>
      ) : (
        form.fields.map(field)
      )}

      {layout === 'stacked' ? (
        <>
          {failure}
          <div className="enquiry-form__submit-full">{submitBtn}</div>
          <RecaptchaNotice />
        </>
      ) : (
        <>
          <RecaptchaNotice />
          {failure}
          <div className="enquiry-form__controls">
            {submitBtn}
            {onCancel && (
              <button type="button" className="enquiry-form__cancel" onClick={onCancel}>Cancel</button>
            )}
          </div>
        </>
      )}
    </form>
  );
}
